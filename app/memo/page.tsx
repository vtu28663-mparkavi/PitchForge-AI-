"use client";

import ReactMarkdown from "react-markdown";
import { useEffect, useState } from "react";

export default function MemoPage() {
  const [memo, setMemo] = useState("Generating investor memo...");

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
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h1 className="text-3xl font-bold text-purple-700 mb-6">
          Investor Memo
        </h1>

        <div className="text-gray-700 prose max-w-none">
          <ReactMarkdown>{memo}</ReactMarkdown>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={downloadPPT}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Download PPT
          </button>
        </div>
      </div>
    </main>
  );
}