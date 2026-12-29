CREATE TABLE public.course_workbooks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_slug text NOT NULL CHECK (char_length(course_slug) <= 80),
  project_key text NOT NULL DEFAULT '' CHECK (char_length(project_key) <= 80),
  data jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (pg_column_size(data) <= 200000),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, course_slug, project_key)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.course_workbooks TO authenticated;
GRANT ALL ON public.course_workbooks TO service_role;

ALTER TABLE public.course_workbooks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Learners read own workbook" ON public.course_workbooks
  FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY "Learners create own workbook" ON public.course_workbooks
  FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Learners update own workbook" ON public.course_workbooks
  FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Learners delete own workbook" ON public.course_workbooks
  FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);

CREATE TRIGGER update_course_workbooks_updated_at BEFORE UPDATE ON public.course_workbooks
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.formations (title, description, domain, type, duration_hours, modules_count, level, slug)
VALUES ('Effectuation', 'La logique des entrepreneurs experts, d''après Effectual Entrepreneurship (Sarasvathy et Wheatley).', 'entrepreneuriat', 'startunup', 3, 5, 'debutant', 'effectuation')
ON CONFLICT (slug) DO NOTHING;