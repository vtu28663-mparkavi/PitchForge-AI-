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


  // DO NOT CHANGE - Supabase + AI data flow
  const testData = async () => {


    const { data: { user } } = await supabase.auth.getUser();

const { data, error } = await supabase
  .from("projects")
  .insert([
    {
      user_id: user?.id,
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


    // Store data for generated AI pitch deck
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


  return (<main className="min-h-screen bg-gradient-to-br from-purple-100 via-purple-50 to-white p-8 flex justify-center">

      <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-5xl border border-purple-200">


        {/* Header */}
        <div className="text-center mb-10">

          <div className="text-6xl mb-3">
            🚀
          </div>

          <h1 className="text-5xl font-bold text-purple-700 mb-3">
            Create Your AI Pitch Deck
          </h1>

          <p className="text-gray-600 text-lg">
            Transform your startup idea into an investor-ready pitch deck using AI.
          </p>

        </div>


        {/* Startup Basics */}
        <div className="bg-purple-50 p-6 rounded-2xl mb-6">

          <h2 className="text-2xl font-bold text-purple-700 mb-5">
            💡 Startup Information
          </h2>


          <div className="grid md:grid-cols-2 gap-5">


            <div>
              <label className="block font-semibold mb-2">
                Startup Name
              </label>

              <input
                type="text"
                value={startupName}
                onChange={(e) => setStartupName(e.target.value)}
                placeholder="Ex: EcoCart AI"
                className="w-full border-2 border-purple-200 rounded-xl p-3 focus:outline-none focus:border-purple-600"
              />
            </div>


            <div>
              <label className="block font-semibold mb-2">
                Industry
              </label>

              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="Ex: Healthcare, AI, Education"
                className="w-full border-2 border-purple-200 rounded-xl p-3 focus:outline-none focus:border-purple-600"
              />
            </div>

          </div>

        </div>


        {/* Problem & Solution */}
        <div className="bg-purple-50 p-6 rounded-2xl mb-6">

          <h2 className="text-2xl font-bold text-purple-700 mb-5">
            🌎 Problem & Solution
          </h2>


          <label className="block font-semibold mb-2">
            Problem Statement
          </label>

          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="What problem does your startup solve?"
            className="w-full border-2 border-purple-200 rounded-xl p-3 h-28 mb-5 focus:outline-none focus:border-purple-600"
          />


          <label className="block font-semibold mb-2">
            Solution
          </label>

          <textarea
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            placeholder="Describe your solution"
            className="w-full border-2 border-purple-200 rounded-xl p-3 h-28 focus:outline-none focus:border-purple-600"
          />

        </div>{/* Business & Funding */}
        <div className="bg-purple-50 p-6 rounded-2xl mb-8">

          <h2 className="text-2xl font-bold text-purple-700 mb-5">
            📈 Business & Funding
          </h2>


          <div className="grid md:grid-cols-2 gap-5">


            <div>
              <label className="block font-semibold mb-2">
                Target Market
              </label>

              <input
                type="text"
                value={targetMarket}
                onChange={(e) => setTargetMarket(e.target.value)}
                placeholder="Ex: College students, small businesses"
                className="w-full border-2 border-purple-200 rounded-xl p-3 focus:outline-none focus:border-purple-600"
              />
            </div>


            <div>
              <label className="block font-semibold mb-2">
                Revenue Model
              </label>

              <input
                type="text"
                value={revenueModel}
                onChange={(e) => setRevenueModel(e.target.value)}
                placeholder="Ex: Subscription, Commission"
                className="w-full border-2 border-purple-200 rounded-xl p-3 focus:outline-none focus:border-purple-600"
              />
            </div>


            <div>
              <label className="block font-semibold mb-2">
                Competitors
              </label>

              <input
                type="text"
                value={competitors}
                onChange={(e) => setCompetitors(e.target.value)}
                placeholder="Ex: Existing companies"
                className="w-full border-2 border-purple-200 rounded-xl p-3 focus:outline-none focus:border-purple-600"
              />
            </div>


            <div>
              <label className="block font-semibold mb-2">
                Funding Requirement
              </label>

              <input
                type="text"
                value={fundingRequirement}
                onChange={(e) => setFundingRequirement(e.target.value)}
                placeholder="Ex: ₹5 Lakhs"
                className="w-full border-2 border-purple-200 rounded-xl p-3 focus:outline-none focus:border-purple-600"
              />
            </div>


          </div>

        </div>


        {/* Generate Button */}
        <button
          onClick={testData}
          className="w-full bg-gradient-to-r from-purple-700 to-purple-500 text-white py-5 rounded-2xl text-lg font-bold hover:scale-105 transition duration-300 shadow-xl"
        >
          ✨ Generate AI Pitch Deck
        </button>


      </div>

    </main>

  );

}