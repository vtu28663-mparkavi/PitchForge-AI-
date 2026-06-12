"use client";

import { useEffect, useState } from "react";

export default function GeneratedDeck() {
  const [startupName, setStartupName] = useState("");
  const [industry, setIndustry] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [targetMarket, setTargetMarket] = useState("");
  const [revenueModel, setRevenueModel] = useState("");
  const [competitors, setCompetitors] = useState("");
  const [fundingRequirement, setFundingRequirement] = useState("");

  useEffect(() => {
    setStartupName(localStorage.getItem("startupName") || "");
    setIndustry(localStorage.getItem("industry") || "");
    setProblem(localStorage.getItem("problem") || "");
    setSolution(localStorage.getItem("solution") || "");
    setTargetMarket(localStorage.getItem("targetMarket") || "");
    setRevenueModel(localStorage.getItem("revenueModel") || "");
    setCompetitors(localStorage.getItem("competitors") || "");
    setFundingRequirement(localStorage.getItem("fundingRequirement") || "");
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-100 to-purple-300 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-xl p-8">

        <div className="text-center mb-8">
          <div className="text-6xl mb-3">✅</div>

          <h1 className="text-4xl font-bold text-purple-700">
            {startupName || "Pitch Deck Generated"}
          </h1>

          <p className="text-gray-600 mt-2">
            Your startup pitch deck is ready
          </p>
        </div>

        <div className="space-y-4">

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Industry</h2>
            <p>{industry}</p>
          </div>

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Problem</h2>
            <p>{problem}</p>
          </div>

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Solution</h2>
            <p>{solution}</p>
          </div>

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Target Market</h2>
            <p>{targetMarket}</p>
          </div>

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Revenue Model</h2>
            <p>{revenueModel}</p>
          </div>

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Competitors</h2>
            <p>{competitors}</p>
          </div>

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Funding Requirement</h2>
            <p>{fundingRequirement}</p>
          </div>

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Market Opportunity</h2>
            <p>AI-generated content coming soon.</p>
          </div>

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Business Model</h2>
            <p>AI-generated content coming soon.</p>
          </div>

          <div className="border rounded-xl p-4">
            <h2 className="font-bold text-lg text-purple-700">Financial Summary</h2>
            <p>AI-generated content coming soon.</p>
          </div>

        </div>

        <div className="flex gap-4 mt-8 justify-center">

          <a
  href="/memo"
  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold"
>
  Generate Memo
</a>

          

        </div>

      </div>
    </main>
  );
}