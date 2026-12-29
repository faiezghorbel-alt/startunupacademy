ALTER POLICY "Anyone can view availability" ON public.mentor_availability
  USING (
    EXISTS (
      SELECT 1 FROM public.mentors m
      WHERE m.id = mentor_availability.mentor_id
        AND m.is_active
    )
  );