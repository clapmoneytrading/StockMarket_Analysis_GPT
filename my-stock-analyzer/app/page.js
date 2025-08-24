"use client";
import { useState } from "react";

export default function Home() {
  const [stock, setStock] = useState("");
  const [result, setResult] = useState("📊 Enter a stock ticker to analyze.");

  const analyzeStock = async () => {
    setResult(`⏳ Analyzing ${stock}...`);

    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stock }),
    });

    const data = await res.json();
    setResult(data.analysis);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-2xl">
        <h1 className="text-2xl font-bold mb-4">📊 Stock Analysis Assistant</h1>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="Enter NSE Ticker (e.g., INFY, COFORGE)"
            className="flex-1 p-2 border rounded-lg"
          />
          <button
            onClick={analyzeStock}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Analyze
          </button>
        </div>
        <div className="whitespace-pre-wrap text-gray-800">{result}</div>
      </div>
    </div>
  );
}
