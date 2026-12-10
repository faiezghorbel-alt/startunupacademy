-- Startup votes: own rows (+ admins)
DROP POLICY "Anyone can view votes" ON public.marketplace_votes;
CREATE POLICY "Members read own votes" ON public.marketplace_votes FOR SELECT TO authenticated USING (
  user_id = (select auth.uid())
  OR (select public.has_role((select auth.uid()), 'admin'::public.app_role))
);

-- Comment votes: own rows; totals through a counts-only function
DROP POLICY "Authenticated can view comment votes" ON public.marketplace_comment_votes;
CREATE POLICY "Members read own comment votes" ON public.marketplace_comment_votes FOR SELECT TO authenticated USING (
  user_id = (select auth.uid())
);

CREATE OR REPLACE FUNCTION public.get_comment_vote_counts(_comment_ids uuid[])
RETURNS TABLE(comment_id uuid, helpful bigint, not_helpful bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT v.comment_id,
         count(*) FILTER (WHERE v.is_helpful),
         count(*) FILTER (WHERE NOT v.is_helpful)
  FROM public.marketplace_comment_votes v
  JOIN public.marketplace_comments c ON c.id = v.comment_id
  JOIN public.marketplace_startups s ON s.id = c.startup_id
  WHERE v.comment_id = ANY(_comment_ids)
    AND auth.uid() IS NOT NULL
    AND (s.is_approved OR s.created_by = auth.uid() OR c.user_id = auth.uid()
         OR public.has_role(auth.uid(), 'admin'::public.app_role))
  GROUP BY v.comment_id;
$$;
REVOKE EXECUTE ON FUNCTION public.get_comment_vote_counts(uuid[]) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_comment_vote_counts(uuid[]) TO authenticated, service_role;

-- Mentor reviews: participants only (admins keep their existing policy)
DROP POLICY "Anyone authenticated can read reviews" ON public.mentor_reviews;
CREATE POLICY "Participants read session reviews" ON public.mentor_reviews FOR SELECT TO authenticated USING (
  reviewer_id = (select auth.uid())
  OR reviewee_id = (select auth.uid())
  OR EXISTS (
    SELECT 1 FROM public.mentor_sessions s
    JOIN public.mentors m ON m.id = s.mentor_id
    WHERE s.id = mentor_reviews.session_id AND m.user_id = (select auth.uid())
  )
);

-- Quizzes: stored answers stay admin-only (existing admin policy)
DROP POLICY "Anyone can view quizzes" ON public.formation_quizzes;

CREATE OR REPLACE FUNCTION public.get_latest_quiz_id(p_formation_id uuid)
RETURNS uuid
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT q.id FROM public.formation_quizzes q
  WHERE q.formation_id = p_formation_id AND auth.uid() IS NOT NULL
  ORDER BY q.generated_at DESC LIMIT 1;
$$;
REVOKE EXECUTE ON FUNCTION public.get_latest_quiz_id(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_latest_quiz_id(uuid) TO authenticated, service_role;

-- Legal compliance: owner and admin policies remain; displayed fields via a narrow function
DROP POLICY "Authenticated can view legal compliance" ON public.startup_legal_compliance;

CREATE OR REPLACE FUNCTION public.get_startup_legal_status(_user_id uuid)
RETURNS TABLE(legal_form text, rne_number text, rne_date date, tribunal_greffe text,
              rne_registered boolean, patente_obtained boolean, bank_account_pro boolean,
              startup_act_labeled boolean, cnss_declared boolean, startup_act_verified boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT l.legal_form, l.rne_number, l.rne_date, l.tribunal_greffe, l.rne_registered,
         l.patente_obtained, l.bank_account_pro, l.startup_act_labeled, l.cnss_declared,
         l.startup_act_verified
  FROM public.startup_legal_compliance l
  WHERE l.user_id = _user_id
    AND auth.uid() IS NOT NULL
    AND (
      _user_id = auth.uid()
      OR public.has_role(auth.uid(), 'admin'::public.app_role)
      OR EXISTS (SELECT 1 FROM public.marketplace_startups s WHERE s.created_by = _user_id AND s.is_approved)
    )
  LIMIT 1;
$$;
REVOKE EXECUTE ON FUNCTION public.get_startup_legal_status(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_startup_legal_status(uuid) TO authenticated, service_role;

-- Forum threads: direct reads for the author (admins keep their existing policy);
-- the shared list goes through the email-masking function, signed-in members only.
DROP POLICY "Anyone can view threads" ON public.forum_threads;
CREATE POLICY "Authors read own threads" ON public.forum_threads FOR SELECT TO authenticated USING (
  user_id = (select auth.uid())
);

CREATE OR REPLACE FUNCTION public.get_safe_forum_threads()
RETURNS TABLE(id uuid, title text, content text, category text, user_id uuid, is_pinned boolean, replies_count integer, created_at timestamp with time zone, updated_at timestamp with time zone, trainer_name text, trainer_email text, meet_link text, scheduled_date timestamp with time zone, duration_text text, formation_plan text, min_participants integer, max_participants integer, objectives text, is_strategic boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  -- min/max participants, objectives and is_strategic are not stored on threads in this project.
  SELECT ft.id, ft.title, ft.content, ft.category, ft.user_id,
         ft.is_pinned, ft.replies_count, ft.created_at, ft.updated_at,
         ft.trainer_name,
         CASE WHEN public.has_role(auth.uid(), 'admin'::public.app_role) THEN ft.trainer_email ELSE NULL END,
         ft.meet_link, ft.scheduled_date, ft.duration_text, ft.formation_plan,
         NULL::integer, NULL::integer, NULL::text, NULL::boolean
  FROM public.forum_threads ft
  WHERE auth.uid() IS NOT NULL
  ORDER BY ft.is_pinned DESC, ft.updated_at DESC;
$$;
REVOKE EXECUTE ON FUNCTION public.get_safe_forum_threads() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_safe_forum_threads() TO authenticated, service_role;