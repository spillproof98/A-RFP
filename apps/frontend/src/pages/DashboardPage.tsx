import React, { useEffect, useState } from "react";
import Card from "../components/ui/card";
import DonutChart from "../components/ui/DonutChart";
import MagicPanel from "../components/ai/MagicPanel";
import { apiGet } from "../lib/api";
import { Link, useLocation } from "react-router-dom";

type DashboardRfp = {
  id: string;
  title: string;
  progress: number;
  budget: number | null;
  dueDate: string | null;
  status: string;
};

function daysLeft(dateStr: string | null) {
  if (!dateStr) return "No deadline";
  const now = new Date();
  const due = new Date(dateStr);
  const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return "Past due";
  if (diff === 0) return "Due today";
  return `Due in ${diff} days`;
}

function formatBudget(budget: number | null) {
  if (!budget) return "No budget";
  if (budget >= 1000) return `$${(budget / 1000).toFixed(1)}K`;
  return `$${budget}`;
}

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function DashboardPage() {
  const [rfps, setRfps] = useState<DashboardRfp[]>([]);
  const [filteredRfps, setFilteredRfps] = useState<DashboardRfp[]>([]);
  const [search, setSearch] = useState("");
  const [vendorCount, setVendorCount] = useState(0);

  const query = useQuery();
  const urlSearch = query.get("q")?.toLowerCase() || "";

  useEffect(() => {
    async function load() {
      try {
        const rfpsRes = await apiGet("/rfps");
        const vendorRes = await apiGet("/vendors/count");

        const data = rfpsRes.map((r: any) => ({
          id: r.id,
          title: r.title,
          progress: r.progress ?? 0,
          budget: r.budget ?? null,
          dueDate: r.dueDate ?? null,
          status: r.status ?? "draft",
        }));

        setRfps(data);
        setVendorCount(vendorRes.total);
      } catch (err) {
        console.error("Failed to load dashboard", err);
      }
    }

    load();
  }, []);

  useEffect(() => {
    if (!urlSearch) {
      setFilteredRfps(rfps);
    } else {
      setFilteredRfps(
        rfps.filter(
          (r) =>
            r.title.toLowerCase().includes(urlSearch) ||
            r.status.toLowerCase().includes(urlSearch)
        )
      );
    }
  }, [rfps, urlSearch]);

  function handleSearch() {
    const q = search.toLowerCase();
    setFilteredRfps(
      rfps.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.status.toLowerCase().includes(q)
      )
    );
  }

  function handleReset() {
    setSearch("");
    setFilteredRfps(rfps);
    window.history.replaceState({}, "", "/");
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this RFP?")) return;

    try {
      const res = await fetch(`/api/rfps/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");

      setRfps((prev) => prev.filter((r) => r.id !== id));
      setFilteredRfps((prev) => prev.filter((r) => r.id !== id));
    } catch {
      alert("Error deleting RFP");
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <Card className="kpi">
          <div className="text-sm text-muted">Total RFPs</div>
          <div className="text-2xl font-bold">{filteredRfps.length}</div>
        </Card>

        <Card className="kpi">
          <div className="text-sm text-muted">Vendors</div>
          <div className="text-2xl font-bold">{vendorCount}</div>
        </Card>

        <Card className="kpi">
          <div className="text-sm text-muted">Storage Used</div>
          <div className="text-2xl font-bold">0 MB</div>
        </Card>
      </div>

      <div className="flex items-center gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="border rounded-md px-3 py-2 w-72"
          placeholder="Search RFPs..."
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 rounded-md bg-gradient-to-r from-[#6C5CE7] to-[#00C2A8] text-white text-sm"
        >
          Search
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-md border text-sm"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 space-y-4">
          <Card>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Active RFPs</h3>
              <Link to="/rfp/create" className="text-sm text-primary-500">
                + Create
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              {filteredRfps.length === 0 && (
                <div className="text-sm text-muted">No RFPs found.</div>
              )}

              {filteredRfps.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between border-b pb-3"
                >
                  <div>
                    <div className="font-medium">{r.title}</div>
                    <div className="text-sm text-muted">
                      {daysLeft(r.dueDate)} • {formatBudget(r.budget)}
                    </div>
                    <div className="text-xs text-gray-500">
                      Status: {r.status}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <DonutChart progress={r.progress} size={64} />

                    <Link
                      to={`/rfp/${r.id}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      View
                    </Link>

                    <button
                      onClick={() => handleDelete(r.id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <MagicPanel />
        </div>
      </div>
    </div>
  );
}
