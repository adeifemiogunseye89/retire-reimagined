import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const migration = readFileSync(
  resolve(process.cwd(), "drizzle/migrations/0006_protect_server_owned_report_and_idea_assessments.sql"),
  "utf8",
);

describe("server-owned assessment fields", () => {
  it("keeps retirement report creation and changes server-only", () => {
    expect(migration).toContain('DROP POLICY IF EXISTS "Users can insert own reports" ON public.ai_reports;');
    expect(migration).toContain("REVOKE ALL ON public.ai_reports FROM anon, authenticated;");
    expect(migration).toContain("GRANT SELECT ON public.ai_reports TO authenticated;");
  });

  it("blocks clients from setting or changing idea viability results", () => {
    expect(migration).toContain("IF auth.role() IS DISTINCT FROM 'service_role' THEN");
    expect(migration).toContain("NEW.viability_score := NULL;");
    expect(migration).toContain("NEW.viability_notes := NULL;");
    expect(migration).toContain("NEW.viability_checked_at := NULL;");
    expect(migration).toContain("NEW.viability_score := OLD.viability_score;");
    expect(migration).toContain("NEW.viability_notes := OLD.viability_notes;");
    expect(migration).toContain("NEW.viability_checked_at := OLD.viability_checked_at;");
  });
});