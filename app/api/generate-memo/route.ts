export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log(
      "OPENROUTER KEY EXISTS:",
      !!process.env.OPENROUTER_API_KEY
    );

    const prompt = `
You are a senior Venture Capital analyst preparing an Investor Memo for funding evaluation.

Startup Name: ${body.startupName}
Industry: ${body.industry}
Problem: ${body.problem}
Solution: ${body.solution}

Create a professional Investor Memo that helps investors evaluate whether they should invest in this startup.

Requirements:
- Rewrite the startup idea in professional investor language.
- Clearly explain the problem and market need.
- Explain how the solution solves the problem.
- Highlight business potential and scalability.
- Explain competitive advantages.
- Explain investor benefits and investment potential.
- Mention possible risks and opportunities.
- Do NOT invent any numbers, statistics, growth rates, customer counts, revenue figures, partnerships, integrations, accuracy percentages, market sizes, expansion plans, or business metrics unless explicitly provided by the user.

If information is not available, write assumptions as possibilities, not facts.
- Use professional VC-style language.

Include the following sections:

1. Executive Summary
2. Problem Statement
3. Solution Overview
4. Market Opportunity
5. Business Model
6. Competitive Advantage
7. Growth & Scalability Potential
8. Investment Rationale (Why Investors Should Consider This Startup)
9. Key Risks & Opportunities
10. Investment Recommendation

At the end include:

Prepared By: PitchForge AI
Date: ${new Date().toLocaleDateString("en-GB")}

The memo should be persuasive, professional, investor-focused, and suitable for startup funding discussions.
`;

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "deepseek/deepseek-chat",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    console.log("OPENROUTER RESPONSE:", data);

    const memo =
      data?.choices?.[0]?.message?.content ||
      "Failed to generate memo";

    return Response.json({
      success: true,
      memo,
    });
  } catch (error) {
    console.error("OPENROUTER ERROR:", error);

    return Response.json({
      success: false,
      error: "Failed to generate memo",
    });
  }
}