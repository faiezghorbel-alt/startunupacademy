CREATE FUNCTION public.get_owned_program_applications_detailed()
RETURNS TABLE(id uuid, program_id uuid, program_name text, status text, submission_date date, amount_requested_tnd numeric, stage_at_submission text, created_at timestamptz, updated_at timestamptz, founder_name text, startup_name text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT a.id, a.program_id, p.name, a.status, a.submission_date, a.amount_requested_tnd, a.stage_at_submission, a.created_at, a.updated_at,
         pr.full_name, pr.startup_name
  FROM public.funding_applications a
  JOIN public.funding_programs p ON p.id = a.program_id
  LEFT JOIN public.profiles pr ON pr.user_id = a.user_id
  WHERE a.status IN ('submitted', 'interview', 'accepted', 'rejected')
    AND (p.owner_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::public.app_role));
$$;
REVOKE EXECUTE ON FUNCTION public.get_owned_program_applications_detailed() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_owned_program_applications_detailed() TO authenticated, service_role;
COMMENT ON FUNCTION public.get_owned_program_applications() IS 'DEPRECATED: replaced by get_owned_program_applications_detailed()';

CREATE FUNCTION public.set_owned_application_status(_application_id uuid, _status text)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  _current text;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'not_authenticated' USING ERRCODE = '42501';
  END IF;
  SELECT a.status INTO _current
  FROM public.funding_applications a
  JOIN public.funding_programs p ON p.id = a.program_id
  WHERE a.id = _application_id
    AND (p.owner_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::public.app_role))
  FOR UPDATE OF a;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'application_not_found' USING ERRCODE = '42501';
  END IF;
  IF NOT ((_current = 'submitted' AND _status IN ('interview', 'accepted', 'rejected'))
       OR (_current = 'interview' AND _status IN ('accepted', 'rejected'))) THEN
    RAISE EXCEPTION 'invalid_status_change' USING ERRCODE = '22023';
  END IF;
  UPDATE public.funding_applications
  SET status = _status,
      decision_date = CASE WHEN _status IN ('accepted', 'rejected') THEN CURRENT_DATE ELSE decision_date END
  WHERE id = _application_id;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.set_owned_application_status(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.set_owned_application_status(uuid, text) TO authenticated, service_role;