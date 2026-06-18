"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function CreateDeck() {
  const [startupName, setStartupName] = useState("");
  const [industry, setIndustry] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [targetMarket, setTargetMarket] = useState("");
  const [revenueModel, setRevenueModel] = useState("");
  const [competitors, setCompetitors] = useState("");
  const [fundingRequirement, setFundingRequirement] = useState("");

  const testData = async () => {

    const { data, error } = await supabase
  .from("projects")
  .insert([
    {
      startup_name: startupName,
      industry: industry,
      problem: problem,
      solution: solution,
      target_market: targetMarket,
      revenue_model: revenueModel,
      competitors: competitors,
      funding_requirement: fundingRequirement,
    },
  ])
  .select();

console.log("INSERT DATA:", data);
console.log("SUPABASE ERROR FULL:", error);

    if (error) {
  console.log("Error code:", error.code);
  console.log("Error message:", error.message);
  console.log("Error details:", error.details);
  console.log("Error hint:", error.hint);

  alert("Error: " + error.message);
  return;
}

    // Store data for generated deck page
    localStorage.setItem("startupName", startupName);
    localStorage.setItem("industry", industry);
    localStorage.setItem("problem", problem);
    localStorage.setItem("solution", solution);
    localStorage.setItem("targetMarket", targetMarket);
    localStorage.setItem("revenueModel", revenueModel);
    localStorage.setItem("competitors", competitors);
    localStorage.setItem("fundingRequirement", fundingRequirement);

    window.location.href = "/generated-deck";
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8 flex justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-4xl">

        <h1 className="text-4xl font-bold text-purple-700 mb-2">
          Create Pitch Deck
        </h1>

        <p className="text-gray-600 mb-8">
          Enter your startup details and generate an AI-powered pitch deck.
        </p>
        <label className="block font-bold mb-2">
          Startup Name
        </label>
        <input
          type="text"
          value={startupName}
          onChange={(e) => setStartupName(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
        />

        <label className="block font-bold mb-2">
          Industry
        </label>
        <input
          type="text"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
        />

        <label className="block font-bold mb-2">
          Problem Statement
        </label>
        <textarea
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5 h-24"
        />

        <label className="block font-bold mb-2">
          Solution
        </label>
        <textarea
          value={solution}
          onChange={(e) => setSolution(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5 h-24"
        />

        <label className="block font-bold mb-2">
          Target Market
        </label>
        <input
          type="text"
          value={targetMarket}
          onChange={(e) => setTargetMarket(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
        />

        <label className="block font-bold mb-2">
          Revenue Model
        </label>
        <input
          type="text"
          value={revenueModel}
          onChange={(e) => setRevenueModel(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
        />

        <label className="block font-bold mb-2">
          Competitors
        </label>
        <input
          type="text"
          value={competitors}
          onChange={(e) => setCompetitors(e.target.value)}
          className="w-full border rounded-lg p-3 mb-5"
        />

        <label className="block font-bold mb-2">
          Funding Requirement
        </label>
        <input
          type="text"
          value={fundingRequirement}
          onChange={(e) => setFundingRequirement(e.target.value)}
          className="w-full border rounded-lg p-3 mb-8"
        />

        <button
          onClick={testData}
          className="w-full bg-purple-700 text-white py-4 rounded-lg font-semibold hover:bg-purple-800"
        >
          Generate Pitch Deck
        </button>

      </div>
    </main>
  );
}