CREATE OR REPLACE FUNCTION public.notify_funding_status()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    PERFORM create_notification(NEW.user_id, 'funding_status',
      'Candidature mise à jour',
      'Statut passé à : ' || CASE NEW.status
        WHEN 'shortlist' THEN 'Favori'
        WHEN 'preparing' THEN 'En préparation'
        WHEN 'submitted' THEN 'Soumise'
        WHEN 'interview' THEN 'Entretien'
        WHEN 'accepted' THEN 'Acceptée'
        WHEN 'rejected' THEN 'Refusée'
        ELSE NEW.status
      END,
      '/candidatures');
  END IF;
  RETURN NEW;
END;
$function$;