import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function doSearch() {
    const q = search.trim();
    if (!q) return;
    navigate(`/dashboard?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="w-full bg-white border-b py-3 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <img src="/assets/logo.png" alt="A-RFP" className="h-10" />
        <div>
          <div className="text-lg font-semibold">A-RFP</div>
          <div className="text-xs text-muted">AI-powered RFP management</div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          A
        </div>
      </div>
    </header>
  );
}
