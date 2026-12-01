// deno-lint-ignore-file no-explicit-any
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import {
  aiUsageQuotaResponse,
  checkRateLimit,
  consumeAiUsageQuota,
  rateLimitResponse,
} from "../_shared/rate-limit.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const SUPPORTED_REGIONS = {
  NG: { name: "Nigeria", currency: "NGN", locale: "en-NG" },
  US: { name: "United States", currency: "USD", locale: "en-US" },
  GB: { name: "United Kingdom", currency: "GBP", locale: "en-GB" },
  CA: { name: "Canada", currency: "CAD", locale: "en-CA" },
  DE: { name: "Germany", currency: "EUR", locale: "de-DE" },
  FR: { name: "France", currency: "EUR", locale: "fr-FR" },
  ES: { name: "Spain", currency: "EUR", locale: "es-ES" },
  KE: { name: "Kenya", currency: "KES", locale: "en-KE" },
  GH: { name: "Ghana", currency: "GHS", locale: "en-GH" },
  ZA: { name: "South Africa", currency: "ZAR", locale: "en-ZA" },
} as const;
type SupportedRegion = keyof typeof SUPPORTED_REGIONS;
const LANGUAGE_NAMES: Record<string, string> = {
  en: "English", fr: "French", de: "German", es: "Spanish", sw: "Swahili",
  ha: "Hausa", yo: "Yoruba", ig: "Igbo", zu: "Zulu", af: "Afrikaans",
  ar: "Arabic", he: "Hebrew", pt: "Portuguese",
};
const SUPPORTED_CURRENCIES = new Set(["NGN", "USD", "GBP", "CAD", "EUR", "KES", "GHS", "ZAR"]);
const isSupportedRegion = (value: string): value is SupportedRegion =>
  Object.prototype.hasOwnProperty.call(SUPPORTED_REGIONS, value);

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    // --- Rate limiting (per-user, fail-open). No business logic changed. ---
    if (!(await checkRateLimit("inflation-analysis", user.id))) {
      return rateLimitResponse("inflation-analysis", corsHeaders);
    }


    const parsedBody: unknown = await req.json();
    const body = parsedBody && typeof parsedBody === "object" && !Array.isArray(parsedBody)
      ? parsedBody as Record<string, any>
      : {};
    const { data: profile } = await supabase
      .from("profiles")
      .select("country, currency, language")
      .eq("user_id", user.id)
      .maybeSingle();
    const requestedCountry = typeof body?.country === "string" ? body.country.toUpperCase() : "";
    const profileCountry = typeof profile?.country === "string" ? profile.country.toUpperCase() : "";
    const regionCode: SupportedRegion =
      isSupportedRegion(profileCountry)
        ? profileCountry
        : isSupportedRegion(requestedCountry)
        ? requestedCountry
        : "NG";
    const region = SUPPORTED_REGIONS[regionCode];
    const safeLanguage = typeof profile?.language === "string"
      ? profile.language.toLowerCase().split("-")[0]
      : "";
    const languageName = Object.prototype.hasOwnProperty.call(LANGUAGE_NAMES, safeLanguage)
      ? LANGUAGE_NAMES[safeLanguage]
      : undefined;
    const locale = languageName ? `${safeLanguage}-${regionCode}` : region.locale;
    const country = regionCode;
    const country_name = region.name;
    const profileCurrency = typeof profile?.currency === "string" ? profile.currency.toUpperCase() : "";
    const currency = SUPPORTED_CURRENCIES.has(profileCurrency) ? profileCurrency : region.currency;
    const {
      monthly_savings_target = 0,
      current_savings = 0,
      desired_retirement_income = 0,
      business_income_projection = 0,
      emergency_fund_goal = 0,
      years_horizon = 5,
      pension_projection = 0,
      current_salary = 0,
      business_ideas = [],
      scenario = "moderate",
    } = body;

    // Client is authoritative for the inflation hint (already scenario-adjusted).
    // Fallback is a neutral global default — no country hardcodes.
    const inflation_hint = typeof body.inflation_hint === "number" ? body.inflation_hint : 8;
    const scenarioLabel =
      scenario === "conservative"
        ? "conservative (lower-inflation assumption)"
        : scenario === "pessimistic"
        ? "pessimistic (stress-test / high-inflation assumption)"
        : "moderate (central CPI estimate)";

    const fmt = (n: number) => {
      try {
        return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(n || 0);
      } catch {
        return `${currency} ${Math.round(n || 0).toLocaleString("en-US")}`;
      }
    };

    const systemPrompt = `You are a global financial inflation analyst helping professionals in ${country_name} (${country}) protect their retirement savings. Provide accurate, current estimates of ${country_name}'s annual inflation rate based on recent central bank / national statistics data. All money is in ${currency}. Never mention Nigeria, naira, or NBS unless the user's country is Nigeria. Respond in ${languageName || "the user's preferred language"}. Be encouraging, specific, and practical.`;

    const userPrompt = `Analyze this ${country_name} professional's savings plan against current local inflation:

PROFILE (currency: ${currency}):
- Current salary: ${fmt(current_salary)}/month
- Pension projection: ${fmt(pension_projection)}/month
- Current savings: ${fmt(current_savings)}
- Monthly savings target: ${fmt(monthly_savings_target)}
- Emergency fund goal: ${fmt(emergency_fund_goal)}
- Desired post-retirement income: ${fmt(desired_retirement_income)}/month
- Business income projection: ${fmt(business_income_projection)}/month
- Planning horizon: ${years_horizon} years
- Active business ideas: ${business_ideas.map((i: any) => `${i.title} (${fmt(i.projectedIncome || 0)}/mo)`).join(", ") || "none"}

User's chosen inflation scenario: ${scenarioLabel}.
Indicative annual inflation for ${country_name} under this scenario: ~${inflation_hint}% (you may refine using your latest knowledge of local CPI / central bank data, but stay within the spirit of the chosen scenario). Then return a strict JSON object via the analyze_inflation tool. All monetary fields must be in ${currency}.`;

    const quotaResponse = aiUsageQuotaResponse(
      "inflation-analysis",
      await consumeAiUsageQuota("inflation-analysis", user.id),
      corsHeaders,
    );
    if (quotaResponse) return quotaResponse;

    const aiResp = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          tools: [
            {
              type: "function",
              function: {
                name: "analyze_inflation",
                description: "Return inflation analysis and recommendations",
                parameters: {
                  type: "object",
                  properties: {
                    inflation_rate: {
                      type: "number",
                      description: "Annual inflation rate for the user's country as a percentage (e.g. 28.5)",
                    },
                    inflation_source_note: {
                      type: "string",
                      description: "Short note on the data source (e.g. 'Central bank / national statistics agency, est. current year')",
                    },
                    real_value_today: {
                      type: "number",
                      description: "What the projected nominal savings will be worth in today's purchasing power after years_horizon",
                    },
                    nominal_projected_value: {
                      type: "number",
                      description: "Projected nominal savings (current_savings + monthly_savings_target * 12 * years_horizon)",
                    },
                    inflation_gap_naira: {
                      type: "number",
                      description: "Monthly shortfall in real value vs desired retirement income, in the user's local currency",
                    },
                    inflation_gap_percent: {
                      type: "number",
                      description: "Gap as percent of desired retirement income",
                    },
                    headline_message: {
                      type: "string",
                      description: "One-sentence punchy summary of the gap",
                    },
                    smart_recommendation: {
                      type: "string",
                      description: "2-3 sentence personalized recommendation referencing their specific business ideas or savings level",
                    },
                    what_to_prepare_for: {
                      type: "string",
                      description: "1-2 sentences about inflation hedges and what to watch out for",
                    },
                    adjust_your_plan: {
                      type: "string",
                      description: "1-2 sentences with concrete numeric adjustment suggestions",
                    },
                    new_developments_alert: {
                      type: "string",
                      description: "1 sentence on a recent or trending macro/inflation development they should know",
                    },
                    yearly_projection: {
                      type: "array",
                      description: "Year-by-year projection from year 1 to years_horizon",
                      items: {
                        type: "object",
                        properties: {
                          year: { type: "number" },
                          nominal: { type: "number" },
                          real: { type: "number" },
                        },
                        required: ["year", "nominal", "real"],
                      },
                    },
                    alternative_hedges: {
                      type: "array",
                      description: "2-3 highly specific local inflation hedges for this country (e.g. SACCOs or T-bills for KE, agribusiness or dollar assets for NG)",
                      items: { type: "string" },
                      minItems: 2,
                      maxItems: 3
                    },
                  },
                  required: [
                    "inflation_rate",
                    "inflation_source_note",
                    "real_value_today",
                    "nominal_projected_value",
                    "inflation_gap_naira",
                    "inflation_gap_percent",
                    "headline_message",
                    "smart_recommendation",
                    "what_to_prepare_for",
                    "adjust_your_plan",
                    "new_developments_alert",
                    "yearly_projection",
                    "alternative_hedges"
                  ],
                },
              },
            },
          ],
          tool_choice: { type: "function", function: { name: "analyze_inflation" } },
        }),
      }
    );

    if (!aiResp.ok) {
      const t = await aiResp.text();
      console.error("AI gateway error", aiResp.status, t);
      if (aiResp.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit reached. Please wait a moment and try again." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (aiResp.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits to your workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      throw new Error(`AI gateway returned ${aiResp.status}`);
    }

    const data = await aiResp.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error("No tool call in AI response");

    const analysis = JSON.parse(toolCall.function.arguments);

    // Persist the latest snapshot on the user's plan
    await supabase
      .from("savings_plans")
      .update({
        last_inflation_rate: analysis.inflation_rate,
        last_inflation_check: new Date().toISOString(),
        ai_recommendations: analysis,
      })
      .eq("user_id", user.id);

    return new Response(JSON.stringify(analysis), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("inflation-analysis error", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
