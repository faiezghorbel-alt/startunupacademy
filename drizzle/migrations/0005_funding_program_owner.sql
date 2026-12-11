ALTER TABLE public.funding_programs ADD COLUMN owner_id uuid;
COMMENT ON COLUMN public.funding_programs.owner_id IS 'Account of the incubator that owns the program; assigned by an administrator. NULL = platform catalogue entry.';
CREATE INDEX funding_programs_owner_id_idx ON public.funding_programs (owner_id);
CREATE INDEX IF NOT EXISTS funding_applications_program_id_idx ON public.funding_applications (program_id);

CREATE POLICY "Owners view own funding programs" ON public.funding_programs
  FOR SELECT TO authenticated
  USING (owner_id = (select auth.uid()));

CREATE FUNCTION public.get_owned_program_applications()
RETURNS TABLE(id uuid, program_id uuid, program_name text, status text, submission_date date, amount_requested_tnd numeric, stage_at_submission text, created_at timestamptz, updated_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT a.id, a.program_id, p.name, a.status, a.submission_date, a.amount_requested_tnd, a.stage_at_submission, a.created_at, a.updated_at
  FROM public.funding_applications a
  JOIN public.funding_programs p ON p.id = a.program_id
  WHERE a.status IN ('submitted', 'interview', 'accepted', 'rejected')
    AND (p.owner_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::public.app_role));
$$;
REVOKE EXECUTE ON FUNCTION public.get_owned_program_applications() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_owned_program_applications() TO authenticated, service_role;