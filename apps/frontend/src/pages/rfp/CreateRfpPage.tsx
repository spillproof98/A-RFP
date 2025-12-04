import React, { useState } from "react";
import Button from "../../components/ui/button";

export default function CreateRfpPage() {
  const [title, setTitle] = useState("");
  const [brief, setBrief] = useState("");
  const [budget, setBudget] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState<string>("");

  async function onGenerateDraft() {
    if (!title && !brief) return alert("Enter Title or Brief");

    setLoading(true);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title, brief }),
      });

      if (!res.ok) throw new Error(await res.text());

      const json = await res.json();
      setDraft(json.description || json.content || "");
    } catch (err: any) {
      setDraft("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function onSaveRfp() {
    if (!title) return alert("Title is required");

    const payload = {
      title,
      brief,
      description: draft || brief,
      budget: budget ? Number(budget) : null,
      dueDate: dueDate || null,
      progress: 0,
      status: "draft",
    };

    const res = await fetch("/api/rfps", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) return alert("Failed to create RFP");

    alert("RFP created!");
    window.location.href = "/";
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">

      <h1 className="text-3xl font-semibold text-gray-800">Create RFP</h1>

      {/* FORM GRID */}
      <div className="grid grid-cols-2 gap-8">

        {/* Title */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">Title</label>
          <input
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter RFP Title"
          />
        </div>

        {/* Brief (textarea) */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">Brief</label>
          <textarea
            className="w-full border rounded-lg p-3 h-32 resize-y leading-relaxed focus:ring-2 focus:ring-blue-400"
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Short summary for AI…"
          />
        </div>

        {/* Budget */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">Budget</label>
          <input
            type="number"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="Estimated budget"
          />
        </div>

        {/* Due Date */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">Due Date</label>
          <input
            type="date"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-4">
        <Button onClick={onGenerateDraft}>
          {loading ? "Generating…" : "Generate Draft (AI)"}
        </Button>

        <Button
          onClick={onSaveRfp}
          className="bg-brand-teal text-white hover:opacity-90"
        >
          Save RFP
        </Button>

        <button
          className="px-5 py-2 rounded border bg-white hover:bg-gray-50"
          onClick={() => {
            setTitle("");
            setBrief("");
            setBudget("");
            setDueDate("");
            setDraft("");
          }}
        >
          Clear
        </button>
      </div>

      {/* GENERATED DRAFT */}
      {draft && (
        <div className="border rounded-xl p-6 shadow-sm bg-white">
          <h3 className="font-semibold mb-3 text-gray-800">Generated Draft</h3>

          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="w-full border rounded-lg p-4 h-56 text-sm leading-relaxed resize-y focus:ring-2 focus:ring-blue-400"
          />

          <p className="text-xs mt-2 text-gray-500">
            You can edit the generated text before saving.
          </p>
        </div>
      )}

    </div>
  );
}
