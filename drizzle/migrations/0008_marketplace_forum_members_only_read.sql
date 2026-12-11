-- Reading the marketplace forum now requires a signed-in member (was open to anonymous visitors).
DROP POLICY IF EXISTS "Anyone can view marketplace forum" ON public.marketplace_forum_posts;
CREATE POLICY "Members read marketplace forum"
  ON public.marketplace_forum_posts
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) IS NOT NULL);

DROP POLICY IF EXISTS "Anyone can view forum replies" ON public.marketplace_forum_replies;
CREATE POLICY "Members read marketplace forum replies"
  ON public.marketplace_forum_replies
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) IS NOT NULL);