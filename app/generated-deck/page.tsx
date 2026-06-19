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
    setFundingRequirement(
      localStorage.getItem("fundingRequirement") || ""
    );

  }, []);


  return (

    <main className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-200 p-8 flex justify-center">

      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl p-10 border border-purple-200">


        {/* Header */}
        <div className="text-center mb-10">

          <div className="text-7xl mb-3">
            🚀
          </div>

          <h1 className="text-5xl font-bold text-purple-700 mb-3">
            {startupName || "AI Pitch Deck Ready"}
          </h1>

          <p className="text-gray-600 text-lg">
            Your investor-ready startup pitch deck has been generated successfully.
          </p>

        </div>


        {/* Details */}
        <div className="space-y-5">


          <div className="bg-purple-50 p-5 rounded-2xl shadow border border-purple-200">
            <h2 className="font-bold text-xl text-purple-700">
              🏭 Industry
            </h2>
            <p className="mt-2 text-gray-700">
              {industry}
            </p>
          </div>


          <div className="bg-purple-50 p-5 rounded-2xl shadow border border-purple-200">
            <h2 className="font-bold text-xl text-purple-700">
              ❗ Problem Statement
            </h2>
            <p className="mt-2 text-gray-700">
              {problem}
            </p>
          </div>


          <div className="bg-purple-50 p-5 rounded-2xl shadow border border-purple-200">
            <h2 className="font-bold text-xl text-purple-700">
              💡 Solution
            </h2>
            <p className="mt-2 text-gray-700">
              {solution}
            </p>
          </div>


          <div className="bg-purple-50 p-5 rounded-2xl shadow border border-purple-200">
            <h2 className="font-bold text-xl text-purple-700">
              🎯 Target Market
            </h2>
            <p className="mt-2 text-gray-700">
              {targetMarket}
            </p>
          </div>


          <div className="bg-purple-50 p-5 rounded-2xl shadow border border-purple-200">
            <h2 className="font-bold text-xl text-purple-700">
              💰 Revenue Model
            </h2>
            <p className="mt-2 text-gray-700">
              {revenueModel}
            </p>
          </div>


          <div className="bg-purple-50 p-5 rounded-2xl shadow border border-purple-200">
            <h2 className="font-bold text-xl text-purple-700">
              ⚔️ Competitors
            </h2>
            <p className="mt-2 text-gray-700">
              {competitors}
            </p>
          </div>


          <div className="bg-purple-50 p-5 rounded-2xl shadow border border-purple-200">
            <h2 className="font-bold text-xl text-purple-700">
              📈 Funding Requirement
            </h2>
            <p className="mt-2 text-gray-700">
              {fundingRequirement}
            </p>
          </div>


        </div>


        {/* Generate Memo Button */}
        <div className="mt-10 flex justify-center">

          <a
            href="/memo"
            className="bg-gradient-to-r from-purple-700 to-purple-500 text-white px-10 py-4 rounded-2xl text-lg font-bold shadow-lg hover:scale-105 transition duration-300"
          >
            📄 Generate Investor Memo
          </a>

        </div>


      </div>

    </main>

  );

}