// src/components/ai/AIContentGenerator.tsx
"use client";

import { useState } from "react";

export const AIContentGenerator = ({ onGenerated }: { onGenerated: (text: string) => void }) => {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);

  const generateContent = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/ai/generate-description`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: topic }),
      });
      const data = await res.json();
      onGenerated(data.description);
    } catch {
      alert("Failed to generate description");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4">
      <h4 className="text-sm font-semibold text-brand-dark mb-2">✨ AI Description Generator</h4>
      <div className="flex gap-2">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. Modern Developer Workstation setup..."
          className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none"
        />
        <button
          type="button"
          onClick={generateContent}
          disabled={loading}
          className="bg-brand-secondary hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition disabled:opacity-50"
        >
          {loading ? "Generating..." : "Auto-Generate"}
        </button>
      </div>
    </div>
  );
};