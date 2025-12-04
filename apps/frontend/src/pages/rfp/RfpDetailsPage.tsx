import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "../../components/ui/card";
import InviteVendorModal from "../vendors/InviteVendorModal";
import { apiGet } from "../../lib/api";

export default function RfpDetailsPage() {
  const { id } = useParams();
  const [rfp, setRfp] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);

  async function loadRfp() {
    try {
      const data = await apiGet(`/rfps/${id}`);
      setRfp(data);
    } catch (err) {
      console.error("Failed to load RFP", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) loadRfp();
  }, [id]);

  // -------------------------
  // FIX: NUDGE VENDORS BUTTON
  // -------------------------
  async function handleNudgeVendors() {
    if (!id) return;

    const res = await fetch(`/api/rfps/${id}/nudge`, { method: "POST" });
    const json = await res.json();

    alert(`Nudged ${json.sent} vendors.`);
  }

  // -------------------------
  // FILE UPLOAD
  // -------------------------
  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files?.length || !id) return;

    const file = e.target.files[0];
    const form = new FormData();
    form.append("file", file);
    form.append("rfpId", id);

    try {
      setUploading(true);
      const res = await fetch("/api/library/upload", {
        method: "POST",
        body: form,
      });

      if (!res.ok) throw new Error("Upload failed");

      alert("File uploaded!");
      loadRfp();
    } catch (err) {
      alert("Upload error");
    } finally {
      setUploading(false);
    }
  }

  if (loading) return <div>Loading...</div>;
  if (!rfp) return <div>RFP not found.</div>;

  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-semibold">{rfp.title}</h2>
          <div className="text-sm text-muted">Status: {rfp.status}</div>

          {rfp.dueDate && (
            <div className="text-xs text-muted">
              Due: {new Date(rfp.dueDate).toLocaleDateString()}
            </div>
          )}
        </div>

        <div className="flex gap-3">
          {/* INVITE BUTTON */}
          <button
            onClick={() => setInviteOpen(true)}
            className="px-4 py-2 rounded bg-blue-500 text-white"
          >
            Invite Vendor
          </button>

          {/* NUDGE BUTTON (FIXED) */}
          <button
            onClick={handleNudgeVendors}
            className="px-4 py-2 rounded bg-gradient-to-r from-[#6C5CE7] to-[#00C2A8] text-white"
          >
            Nudge Vendors
          </button>
        </div>
      </div>

      {/* OVERVIEW */}
      <Card>
        <h3 className="font-semibold">Overview</h3>
        <p className="text-sm mt-2 whitespace-pre-line">
          {rfp.description || rfp.brief || "No description available."}
        </p>

        {rfp.budget && (
          <p className="text-sm mt-3 text-muted">
            <strong>Budget:</strong> ${rfp.budget.toLocaleString()}
          </p>
        )}
      </Card>

      {/* PROPOSALS + ATTACHMENTS */}
      <div className="grid grid-cols-2 gap-4">
        {/* PROPOSALS */}
        <Card>
          <h4 className="font-semibold">Proposals</h4>

          {!rfp.proposals?.length ? (
            <div className="mt-3 text-sm text-muted">
              No proposals yet — invite vendors to submit.
            </div>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {rfp.proposals.map((p: any) => (
                <li key={p.id} className="flex justify-between">
                  {p.vendor?.name} — {p.price ? `$${p.price}` : "No price"}
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* ATTACHMENTS */}
        <Card>
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Attachments</h4>

            <label className="text-sm cursor-pointer bg-gray-100 px-3 py-1 rounded border">
              {uploading ? "Uploading..." : "Upload"}
              <input type="file" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>

          {!rfp.attachments?.length ? (
            <div className="mt-3 text-sm text-muted">No files uploaded.</div>
          ) : (
            <ul className="mt-3 text-sm space-y-2">
              {rfp.attachments.map((file: any) => (
                <li key={file.id} className="flex justify-between">
                  {file.filename}
                  <a
                    href={`/uploads/${file.path}`}
                    target="_blank"
                    className="text-blue-600"
                  >
                    View
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* INVITE MODAL */}
      <InviteVendorModal
        rfpId={id}
        open={inviteOpen}
        onClose={() => {
          setInviteOpen(false);
          loadRfp();
        }}
      />
    </div>
  );
}
