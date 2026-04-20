import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { skills, interests } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = `You are an expert career counselor for engineering students. Given a student's technical skills and areas of interest, predict the top 2-3 most suitable career paths.

IMPORTANT: You MUST ONLY suggest career paths that are directly related to the student's selected areas of interest. Do NOT suggest careers outside those areas. For example, if the student selected "Data Science" as their interest, only suggest data science related roles like Data Scientist, Data Analyst, etc. Never suggest unrelated roles.

You MUST respond using the suggest_careers tool. For each career path provide:
- A specific job role title
- A brief description (1 sentence)
- A match percentage (0-100) based on how well their skills align
- A salary range (e.g. "$80,000 - $120,000")
- Demand level ("High Demand", "Growing", or "Moderate")
- 5-6 skills with importance level ("Essential" or "Recommended") and a short reason
- 4 job search links from LinkedIn, Indeed, SimplyHired, Naukri

Order careers by match percentage (highest first). Be realistic with match percentages.

For job links, generate real search URLs like:
- https://www.linkedin.com/jobs/search/?keywords=ROLE
- https://www.indeed.com/jobs?q=ROLE
- https://www.simplyhired.com/search?q=ROLE
- https://www.naukri.com/ROLE-jobs`;

    const userPrompt = `Student Profile:
- Technical Skills: ${skills.join(", ")}
- Areas of Interest: ${interests.join(", ")}

Predict the best career paths for this student.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "suggest_careers",
              description: "Return multiple career predictions for the student",
              parameters: {
                type: "object",
                properties: {
                  careers: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        role: { type: "string" },
                        description: { type: "string" },
                        matchPercentage: { type: "number" },
                        salaryRange: { type: "string" },
                        demand: { type: "string" },
                        skillsToLearn: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              name: { type: "string" },
                              importance: { type: "string" },
                              reason: { type: "string" },
                            },
                            required: ["name", "importance", "reason"],
                          },
                        },
                        jobLinks: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              platform: { type: "string" },
                              url: { type: "string" },
                            },
                            required: ["platform", "url"],
                          },
                        },
                      },
                      required: ["role", "description", "matchPercentage", "salaryRange", "demand", "skillsToLearn", "jobLinks"],
                    },
                  },
                },
                required: ["careers"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "suggest_careers" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error("No tool call in response");

    const result = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("career-predict error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
