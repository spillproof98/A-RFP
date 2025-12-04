import React, { useEffect, useState } from "react";
import { apiGet, apiPost } from "../../lib/api";
import { useParams, useNavigate } from "react-router-dom";

export default function VendorEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vendor, setVendor] = useState<any>(null);

  useEffect(() => {
    apiGet(`/vendors/${id}`).then(setVendor);
  }, [id]);

  async function handleSave() {
    await apiPost(`/vendors/${id}`, vendor); // update route
    alert("Vendor updated!");
    navigate("/vendors");
  }

  if (!vendor) return <div>Loading...</div>;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h2 className="text-2xl font-semibold">Edit Vendor</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm text-muted">Vendor Name</label>
          <input
            className="w-full border rounded p-2"
            value={vendor.name}
            onChange={(e) => setVendor({ ...vendor, name: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm text-muted">Email</label>
          <input
            className="w-full border rounded p-2"
            value={vendor.email}
            onChange={(e) => setVendor({ ...vendor, email: e.target.value })}
          />
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 rounded bg-gradient-to-r from-[#6C5CE7] to-[#00C2A8] text-white"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
