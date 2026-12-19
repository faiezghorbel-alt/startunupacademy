CREATE OR REPLACE FUNCTION public.guard_mentor_session_feedback()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_mentor_id uuid := CASE WHEN TG_OP = 'UPDATE' THEN OLD.mentor_id ELSE NEW.mentor_id END;
  v_trusted boolean;
BEGIN
  -- On UPDATE the session's current mentor decides, never the mentor the caller asks for.
  v_trusted := v_uid IS NULL
    OR public.has_role(v_uid, 'admin')
    OR EXISTS (SELECT 1 FROM public.mentors m WHERE m.id = v_mentor_id AND m.user_id = v_uid);

  IF TG_OP = 'INSERT' THEN
    IF NOT v_trusted THEN
      NEW.mentor_feedback := NULL;
      NEW.mentor_notes := NULL;
    END IF;
    NEW.mentor_feedback_at := CASE WHEN NULLIF(trim(NEW.mentor_feedback), '') IS NULL THEN NULL ELSE now() END;
    RETURN NEW;
  END IF;

  IF NOT v_trusted THEN
    NEW.mentor_id := OLD.mentor_id;
    NEW.startup_user_id := OLD.startup_user_id;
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

REVOKE EXECUTE ON FUNCTION public.guard_mentor_session_feedback() FROM PUBLIC, anon, authenticated;