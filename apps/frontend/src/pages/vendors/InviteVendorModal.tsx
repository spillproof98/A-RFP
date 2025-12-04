import React, { useEffect, useState } from "react";
import VendorDropdown from "./VendorDropdown";

export default function InviteVendorModal({ rfpId, open, onClose }: any) {
  const [vendors, setVendors] = useState([]);
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    async function load() {
      const res = await fetch("/api/vendors");
      const json = await res.json();
      setVendors(json);
    }

    load();
  }, [open]);

  async function assignVendor() {
    if (!selected) return alert("Select a vendor");

    setLoading(true);

    // 👇 FIXED: USE /invite instead of /assign
    const res = await fetch(`/api/rfps/${rfpId}/invite`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ vendorId: selected }),
    });

    setLoading(false);

    if (!res.ok) {
      alert("Failed to invite vendor");
      return;
    }

    alert("Vendor invited!");
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h3 className="text-lg font-semibold mb-3">Invite Vendor</h3>

        <VendorDropdown
          vendors={vendors}
          value={selected}
          onChange={setSelected}
        />

        <div className="flex justify-end gap-3 mt-4">
          <button onClick={onClose} className="px-3 py-1 border rounded">
            Cancel
          </button>

          <button
            onClick={assignVendor}
            className="px-3 py-1 rounded bg-gradient-to-r from-[#6C5CE7] to-[#00C2A8] text-white"
          >
            {loading ? "Inviting…" : "Invite"}
          </button>
        </div>
      </div>
    </div>
  );
}
