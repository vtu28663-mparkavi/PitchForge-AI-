"use client";

import ReactMarkdown from "react-markdown";
import { useEffect, useState } from "react";

export default function MemoPage() {
 const [memo, setMemo] = useState("");
const [loading, setLoading] = useState(true);

  useEffect(() => {
    const generateMemo = async () => {
      const startupName = localStorage.getItem("startupName");
      const industry = localStorage.getItem("industry");
      const problem = localStorage.getItem("problem");
      const solution = localStorage.getItem("solution");

      const response = await fetch("/api/generate-memo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          startupName,
          industry,
          problem,
          solution,
        }),
      });

      const data = await response.json();

      setMemo(data.memo || "Failed to generate memo");
      setLoading(false);

      localStorage.setItem(
        "investorMemo",
        data.memo || "Failed to generate memo"
      );
    };

    generateMemo();
  }, []);


  const downloadPPT = async () => {
    const memo = localStorage.getItem("investorMemo");

    const response = await fetch("/api/generate-ppt", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ memo }),
    });

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Investor-Memo.pptx";

    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  };


  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-200 p-8">


      <div className="max-w-5xl mx-auto">


        {/* Header */}
        <div className="text-center mb-8">

          <div className="text-6xl mb-3">
            📄
          </div>

          <h1 className="text-5xl font-bold text-purple-700 mb-3">
            AI Investor Memo
          </h1>

          <p className="text-gray-600 text-lg">
            Professional investment analysis generated using AI
          </p>

        </div>


        {/* Memo Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 border border-purple-200">


          <div className="bg-purple-50 rounded-2xl p-6">


            <div className="text-gray-700 prose max-w-none">

  {loading ? (
    <div className="flex flex-col items-center py-10">

      <div className="w-12 h-12 border-4 border-purple-300 border-t-purple-700 rounded-full animate-spin mb-4"></div>

      <p className="text-gray-600">
        AI is analyzing your startup and preparing an investor memo...
      </p>

    </div>

  ) : (

    <ReactMarkdown>{memo}</ReactMarkdown>

  )}

</div>


          </div>


          {/* Download Button */}
          <div className="mt-10 flex justify-center">


            <button
              onClick={downloadPPT}
              className="bg-gradient-to-r from-green-600 to-green-500 hover:scale-105 transition duration-300 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg"
            >
              📥 Download Investor PPT
            </button>


          </div>


        </div>


      </div>


    </main>
  );
}