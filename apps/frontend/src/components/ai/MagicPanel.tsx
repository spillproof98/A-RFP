import React, { useState, useEffect } from "react";
import Button from "../ui/button";
import { apiGet } from "../../lib/api";

export default function MagicPanel() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [rfps, setRfps] = useState<any[]>([]);

  useEffect(() => {
    async function loadRfps() {
      try {
        const data = await apiGet("/rfps");
        setRfps(data);
      } catch (err) {
        console.error("Failed to load RFPs", err);
      }
    }
    loadRfps();
  }, []);

  async function onGenerate() {
    try {
      setLoading(true);

      const res = await fetch("/api/ai/generate-answer", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          prompt,
          context: rfps, // 🔥 SEND ALL ACTIVE RFPS TO AI
        }),
      });

      if (!res.ok) throw new Error(await res.text());

      const json = await res.json();
      setAnswer(json.answer || json.text || "No answer");
    } catch (err: any) {
      setAnswer("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card p-4">
      <h3 className="font-semibold text-lg">Magic — AI Auto-Answers</h3>
      <p className="text-sm text-muted mb-3">
        Ask anything about your RFP or let AI draft answers.
      </p>

      <textarea
        className="w-full p-2 border rounded-md mb-3"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={4}
      />

      <div className="flex items-center gap-3">
        <Button onClick={onGenerate}>
          {loading ? "Generating…" : "Generate Answer"}
        </Button>

        <button
          onClick={() => {
            setPrompt("");
            setAnswer(null);
          }}
          className="text-sm text-muted"
        >
          Clear
        </button>
      </div>

      {answer && (
        <pre className="mt-4 bg-gray-50 p-3 rounded text-sm whitespace-pre-wrap break-words">
          {answer}
        </pre>
      )}
    </div>
  );
}
