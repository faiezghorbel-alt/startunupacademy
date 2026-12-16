CREATE OR REPLACE FUNCTION public.is_community_member()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL AND (
    public.has_role(auth.uid(), 'admin'::app_role)
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.user_id = auth.uid() AND p.onboarding_completed = true
    )
  );
$$;
REVOKE EXECUTE ON FUNCTION public.is_community_member() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_community_member() TO authenticated;

ALTER POLICY "Auth users can view posts" ON public.community_posts TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.is_community_member()));

ALTER POLICY "Anyone can view chat" ON public.forum_chat_messages TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.is_community_member()));

ALTER POLICY "Members read marketplace forum" ON public.marketplace_forum_posts TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.is_community_member()));

ALTER POLICY "Members read marketplace forum replies" ON public.marketplace_forum_replies TO authenticated
  USING (
    user_id = (select auth.uid())
    OR ((select public.is_community_member())
        AND EXISTS (SELECT 1 FROM public.marketplace_forum_posts p WHERE p.id = marketplace_forum_replies.post_id))
  );