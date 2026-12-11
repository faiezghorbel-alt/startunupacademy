CREATE TABLE public.ai_usage_daily (
  user_id uuid NOT NULL,
  usage_date date NOT NULL,
  request_count integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, usage_date)
);

GRANT SELECT ON public.ai_usage_daily TO authenticated;
GRANT ALL ON public.ai_usage_daily TO service_role;

ALTER TABLE public.ai_usage_daily ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own AI usage"
  ON public.ai_usage_daily FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()));

-- Counts one AI request for the signed-in user; refuses past 30 a day (Tunis time).
-- The limit lives here, not in a parameter, so a caller cannot raise it.
CREATE OR REPLACE FUNCTION public.consume_ai_quota()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _limit constant integer := 30;
  _day date := (now() AT TIME ZONE 'Africa/Tunis')::date;
  _count integer;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'not authenticated' USING ERRCODE = '28000';
  END IF;

  INSERT INTO public.ai_usage_daily AS u (user_id, usage_date, request_count)
  VALUES (_uid, _day, 1)
  ON CONFLICT (user_id, usage_date)
  DO UPDATE SET request_count = u.request_count + 1, updated_at = now()
  WHERE u.request_count < _limit
  RETURNING u.request_count INTO _count;

  IF _count IS NULL THEN
    RETURN jsonb_build_object('allowed', false, 'used', _limit, 'limit', _limit);
  END IF;
  RETURN jsonb_build_object('allowed', true, 'used', _count, 'limit', _limit);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.consume_ai_quota() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.consume_ai_quota() TO authenticated, service_role;

-- Single access rule of the Strategic Pole, for the signed-in user:
-- admin, or at least one completed course, or authorised by the admin.
CREATE OR REPLACE FUNCTION public.has_strategic_access()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL AND (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR EXISTS (SELECT 1 FROM public.formation_completions c WHERE c.user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.strategic_access_requests r WHERE r.user_id = auth.uid() AND r.status = 'approved')
    OR EXISTS (SELECT 1 FROM public.trainer_animated_sessions s WHERE s.trainer_user_id = auth.uid() AND s.status = 'validated')
    OR EXISTS (SELECT 1 FROM public.formation_trainers t WHERE t.user_id = auth.uid() AND t.status = 'approved')
  );
$$;

REVOKE EXECUTE ON FUNCTION public.has_strategic_access() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_strategic_access() TO authenticated, service_role;

CREATE INDEX IF NOT EXISTS formation_completions_user_id_idx ON public.formation_completions (user_id);

-- Server-side enforcement: creating a Strategic Pole project requires the rule above.
CREATE POLICY "Strategic access required to create strategic projects"
  ON public.strategic_projects AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK ((select public.has_strategic_access()));

CREATE POLICY "Strategic access required to create incubation projects"
  ON public.incubation_projects AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK ((select public.has_strategic_access()));

CREATE POLICY "Strategic access required to create mvp projects"
  ON public.mvp_validator_projects AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK ((select public.has_strategic_access()));