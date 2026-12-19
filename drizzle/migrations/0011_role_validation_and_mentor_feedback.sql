-- 1. Role validation --------------------------------------------------------
ALTER TABLE public.user_role_types ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending';
ALTER TABLE public.user_role_types ADD COLUMN IF NOT EXISTS reviewed_at timestamptz;
ALTER TABLE public.user_role_types ADD COLUMN IF NOT EXISTS reviewed_by uuid;
COMMENT ON COLUMN public.user_role_types.status IS 'pending | approved | rejected. startuper is approved automatically; other roles are decided by an admin.';

-- Roles that existed before validation keep working.
UPDATE public.user_role_types SET status = 'approved' WHERE status = 'pending';

ALTER TABLE public.user_role_types
  ADD CONSTRAINT user_role_types_status_check CHECK (status IN ('pending', 'approved', 'rejected'));

CREATE INDEX IF NOT EXISTS user_role_types_status_idx ON public.user_role_types (status);

CREATE OR REPLACE FUNCTION public.guard_role_type_status()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  -- Migrations and server-side jobs are trusted.
  IF v_uid IS NULL THEN
    RETURN NEW;
  END IF;

  IF public.has_role(v_uid, 'admin') THEN
    IF TG_OP = 'INSERT' THEN
      IF NEW.role_type = 'startuper' OR NEW.user_id = v_uid THEN
        NEW.status := 'approved';
      END IF;
      IF NEW.status <> 'pending' THEN
        NEW.reviewed_at := now();
        NEW.reviewed_by := v_uid;
      END IF;
    ELSIF NEW.status IS DISTINCT FROM OLD.status THEN
      NEW.reviewed_at := now();
      NEW.reviewed_by := v_uid;
    END IF;
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.status := CASE WHEN NEW.role_type = 'startuper' THEN 'approved' ELSE 'pending' END;
    NEW.reviewed_at := NULL;
    NEW.reviewed_by := NULL;
  ELSE
    NEW.user_id := OLD.user_id;
    NEW.role_type := OLD.role_type;
    NEW.status := OLD.status;
    NEW.reviewed_at := OLD.reviewed_at;
    NEW.reviewed_by := OLD.reviewed_by;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_guard_role_type_status
  BEFORE INSERT OR UPDATE ON public.user_role_types
  FOR EACH ROW EXECUTE FUNCTION public.guard_role_type_status();

CREATE POLICY "Admins manage role types"
  ON public.user_role_types FOR ALL TO authenticated
  USING (public.has_role((SELECT auth.uid()), 'admin'))
  WITH CHECK (public.has_role((SELECT auth.uid()), 'admin'));

-- The mentor directory entry follows the validated role. The previous body wrote to
-- columns that do not exist on public.mentors, so activating the mentor role failed.
CREATE OR REPLACE FUNCTION public.handle_mentor_role_added()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_name text;
  v_expertise text;
BEGIN
  IF NEW.role_type <> 'mentor' THEN
    RETURN NEW;
  END IF;

  IF NEW.status = 'approved' THEN
    SELECT p.full_name, p.expertise_domain INTO v_name, v_expertise
    FROM public.profiles p WHERE p.user_id = NEW.user_id;

    INSERT INTO public.mentors (user_id, full_name, expertise_tags, is_active)
    VALUES (
      NEW.user_id,
      COALESCE(NULLIF(trim(v_name), ''), 'Mentor'),
      CASE WHEN NULLIF(trim(v_expertise), '') IS NULL THEN '{}'::text[] ELSE ARRAY[trim(v_expertise)] END,
      true
    )
    ON CONFLICT (user_id) DO UPDATE SET is_active = true, updated_at = now();
  ELSE
    UPDATE public.mentors SET is_active = false, updated_at = now()
    WHERE user_id = NEW.user_id AND is_active;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_handle_mentor_role_reviewed
  AFTER UPDATE OF status ON public.user_role_types
  FOR EACH ROW WHEN (NEW.status IS DISTINCT FROM OLD.status)
  EXECUTE FUNCTION public.handle_mentor_role_added();

CREATE OR REPLACE FUNCTION public.notify_role_reviewed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_label text := CASE NEW.role_type::text
    WHEN 'mentor' THEN 'Mentor'
    WHEN 'investor' THEN 'Investisseur'
    WHEN 'incubator' THEN 'Incubateur'
    ELSE 'Startuper' END;
BEGIN
  IF NEW.status = 'approved' THEN
    PERFORM public.create_notification(NEW.user_id, 'role_review', 'Rôle validé',
      'Votre rôle ' || v_label || ' a été validé : sa vue est ouverte dans Mission Control.', '/mission-control?role=' || NEW.role_type::text);
  ELSIF NEW.status = 'rejected' THEN
    PERFORM public.create_notification(NEW.user_id, 'role_review', 'Rôle refusé',
      'Votre demande de rôle ' || v_label || ' n''a pas été retenue.', '/profil/roles');
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_notify_role_reviewed
  AFTER UPDATE OF status ON public.user_role_types
  FOR EACH ROW WHEN (NEW.status IS DISTINCT FROM OLD.status)
  EXECUTE FUNCTION public.notify_role_reviewed();

-- A mentor entry is listed only for a validated mentor role (or when an admin manages it).
CREATE OR REPLACE FUNCTION public.guard_mentor_activation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  IF NEW.is_active
     AND v_uid IS NOT NULL
     AND NOT public.has_role(v_uid, 'admin')
     AND NOT EXISTS (
       SELECT 1 FROM public.user_role_types r
       WHERE r.user_id = NEW.user_id AND r.role_type = 'mentor' AND r.status = 'approved'
     ) THEN
    NEW.is_active := false;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_guard_mentor_activation
  BEFORE INSERT OR UPDATE ON public.mentors
  FOR EACH ROW EXECUTE FUNCTION public.guard_mentor_activation();

REVOKE EXECUTE ON FUNCTION public.guard_role_type_status() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.notify_role_reviewed() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.guard_mentor_activation() FROM PUBLIC, anon, authenticated;

-- 2. Dated mentor feedback visible to the founder -----------------------------
ALTER TABLE public.mentor_sessions ADD COLUMN IF NOT EXISTS mentor_feedback text;
ALTER TABLE public.mentor_sessions ADD COLUMN IF NOT EXISTS mentor_feedback_at timestamptz;
COMMENT ON COLUMN public.mentor_sessions.mentor_feedback IS 'Feedback the mentor shares with the founder; mentor_notes stays the mentor''s own notes.';

CREATE OR REPLACE FUNCTION public.guard_mentor_session_feedback()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_trusted boolean;
BEGIN
  v_trusted := v_uid IS NULL
    OR public.has_role(v_uid, 'admin')
    OR EXISTS (SELECT 1 FROM public.mentors m WHERE m.id = NEW.mentor_id AND m.user_id = v_uid);

  IF TG_OP = 'INSERT' THEN
    IF NOT v_trusted THEN
      NEW.mentor_feedback := NULL;
      NEW.mentor_notes := NULL;
    END IF;
    NEW.mentor_feedback_at := CASE WHEN NULLIF(trim(NEW.mentor_feedback), '') IS NULL THEN NULL ELSE now() END;
    RETURN NEW;
  END IF;

  IF NOT v_trusted THEN
    NEW.mentor_feedback := OLD.mentor_feedback;
    NEW.mentor_feedback_at := OLD.mentor_feedback_at;
    NEW.mentor_notes := OLD.mentor_notes;
  ELSIF NEW.mentor_feedback IS DISTINCT FROM OLD.mentor_feedback THEN
    NEW.mentor_feedback_at := CASE WHEN NULLIF(trim(NEW.mentor_feedback), '') IS NULL THEN NULL ELSE now() END;
  ELSE
    NEW.mentor_feedback_at := OLD.mentor_feedback_at;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_guard_mentor_session_feedback
  BEFORE INSERT OR UPDATE ON public.mentor_sessions
  FOR EACH ROW EXECUTE FUNCTION public.guard_mentor_session_feedback();

REVOKE EXECUTE ON FUNCTION public.guard_mentor_session_feedback() FROM PUBLIC, anon, authenticated;

CREATE INDEX IF NOT EXISTS mentor_sessions_startup_user_id_idx ON public.mentor_sessions (startup_user_id);
CREATE INDEX IF NOT EXISTS mentor_sessions_mentor_id_idx ON public.mentor_sessions (mentor_id);