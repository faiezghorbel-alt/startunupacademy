ALTER POLICY "View likes" ON public.community_post_likes TO authenticated USING (user_id = (select auth.uid()));

ALTER POLICY "View RSVPs" ON public.community_event_rsvps TO authenticated USING (
  user_id = (select auth.uid())
  OR (select public.has_role((select auth.uid()), 'admin'::public.app_role))
  OR EXISTS (SELECT 1 FROM public.community_events e WHERE e.id = community_event_rsvps.event_id AND e.user_id = (select auth.uid()))
);

DROP POLICY "Anyone can view comments" ON public.marketplace_comments;
CREATE POLICY "Approved startup comments are public" ON public.marketplace_comments FOR SELECT TO anon USING (
  EXISTS (SELECT 1 FROM public.marketplace_startups s WHERE s.id = marketplace_comments.startup_id AND s.is_approved)
);
CREATE POLICY "Members read approved or own startup comments" ON public.marketplace_comments FOR SELECT TO authenticated USING (
  user_id = (select auth.uid())
  OR (select public.has_role((select auth.uid()), 'admin'::public.app_role))
  OR EXISTS (SELECT 1 FROM public.marketplace_startups s WHERE s.id = marketplace_comments.startup_id AND (s.is_approved OR s.created_by = (select auth.uid())))
);

ALTER POLICY "Authenticated can view kpis" ON public.marketplace_kpis TO authenticated USING (
  EXISTS (SELECT 1 FROM public.marketplace_startups s WHERE s.id = marketplace_kpis.startup_id AND s.is_approved)
);
ALTER POLICY "Authenticated can view pitch decks" ON public.marketplace_pitch_decks TO authenticated USING (
  EXISTS (SELECT 1 FROM public.marketplace_startups s WHERE s.id = marketplace_pitch_decks.startup_id AND s.is_approved)
);