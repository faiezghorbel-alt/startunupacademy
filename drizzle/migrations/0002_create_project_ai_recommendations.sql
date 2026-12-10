CREATE TABLE public.project_ai_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  project_id uuid NOT NULL,
  project_source text NOT NULL CHECK (project_source IN ('incubation','mvp','strategic')),
  project_name text,
  mode text NOT NULL,
  prompt text,
  content text NOT NULL CHECK (char_length(content) BETWEEN 1 AND 20000),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX project_ai_recommendations_user_project_idx ON public.project_ai_recommendations (user_id, project_id, created_at DESC);
GRANT SELECT, INSERT, DELETE ON public.project_ai_recommendations TO authenticated;
GRANT ALL ON public.project_ai_recommendations TO service_role;
ALTER TABLE public.project_ai_recommendations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own AI recommendations" ON public.project_ai_recommendations FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users add own AI recommendations" ON public.project_ai_recommendations FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own AI recommendations" ON public.project_ai_recommendations FOR DELETE TO authenticated USING (auth.uid() = user_id);