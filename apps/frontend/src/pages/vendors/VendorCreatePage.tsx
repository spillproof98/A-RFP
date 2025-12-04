import React, { useState } from "react";
import { apiPost } from "../../lib/api";
import { useNavigate } from "react-router-dom";

export default function VendorCreatePage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name || !email) return alert("All fields required");

    await apiPost("/vendors", { name, email });

    alert("Vendor created successfully!");
    navigate("/vendors");
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h2 className="text-2xl font-semibold">Add New Vendor</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-muted">Vendor Name</label>
          <input
            className="w-full border rounded p-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter vendor name"
          />
        </div>

        <div>
          <label className="block text-sm text-muted">Email</label>
          <input
            type="email"
            className="w-full border rounded p-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter vendor email"
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded bg-gradient-to-r from-[#6C5CE7] to-[#00C2A8] text-white"
        >
          Create Vendor
        </button>
      </form>
    </div>
  );
}
