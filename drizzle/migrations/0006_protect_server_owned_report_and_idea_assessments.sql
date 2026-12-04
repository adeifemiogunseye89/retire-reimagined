DROP POLICY IF EXISTS "Users can insert own reports" ON public.ai_reports;
REVOKE ALL ON public.ai_reports FROM anon, authenticated;
GRANT SELECT ON public.ai_reports TO authenticated;
GRANT ALL ON public.ai_reports TO service_role;

CREATE OR REPLACE FUNCTION public.prevent_client_idea_viability_writes()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF auth.role() IS DISTINCT FROM 'service_role' THEN
    IF TG_OP = 'INSERT' THEN
      NEW.viability_score := NULL;
      NEW.viability_notes := NULL;
      NEW.viability_checked_at := NULL;
    ELSE
      NEW.viability_score := OLD.viability_score;
      NEW.viability_notes := OLD.viability_notes;
      NEW.viability_checked_at := OLD.viability_checked_at;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS business_ideas_protect_viability ON public.business_ideas;
CREATE TRIGGER business_ideas_protect_viability
  BEFORE INSERT OR UPDATE ON public.business_ideas
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_client_idea_viability_writes();

GRANT ALL ON public.business_ideas TO service_role;