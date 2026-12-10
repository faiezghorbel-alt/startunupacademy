DROP POLICY "Users read own AI recommendations" ON public.project_ai_recommendations;
DROP POLICY "Users add own AI recommendations" ON public.project_ai_recommendations;
DROP POLICY "Users delete own AI recommendations" ON public.project_ai_recommendations;
CREATE POLICY "Users read own AI recommendations" ON public.project_ai_recommendations FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY "Users add own AI recommendations" ON public.project_ai_recommendations FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Users delete own AI recommendations" ON public.project_ai_recommendations FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);