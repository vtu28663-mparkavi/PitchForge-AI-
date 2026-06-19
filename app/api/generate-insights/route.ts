const generateInsights = async (data: any) => {
  try {
    setLoadingAI(true);

    const response = await fetch("/api/generate-insights", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (result.success) {
      const text = result.insights;

      const market = text
        .split("Business Model:")[0]
        .replace("Market Opportunity:", "")
        .trim();

      const business = text
        .split("Business Model:")[1]
        ?.split("Financial Summary:")[0]
        .trim();

      const financial = text
        .split("Financial Summary:")[1]
        ?.trim();

      setMarketOpportunity(market);
      setBusinessModelAI(business || "");
      setFinancialSummary(financial || "");

    } else {
      setMarketOpportunity("Failed to generate AI analysis");
      setBusinessModelAI("Failed to generate AI analysis");
      setFinancialSummary("Failed to generate AI analysis");
    }

  } catch (error) {
    console.error(error);

    setMarketOpportunity("Error generating AI analysis");
    setBusinessModelAI("Error generating AI analysis");
    setFinancialSummary("Error generating AI analysis");

  } finally {
    setLoadingAI(false);
  }
};