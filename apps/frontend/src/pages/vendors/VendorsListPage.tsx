import React, { useEffect, useState } from "react";
import Card from "../../components/ui/card";
import { apiGet } from "../../lib/api";
import { Link } from "react-router-dom";

export default function VendorsListPage() {
  const [vendors, setVendors] = useState<
    { id: string; name: string; email: string }[]
  >([]);

  useEffect(() => {
    async function load() {
      try {
        const data = await apiGet("/vendors");
        setVendors(data);
      } catch (err) {
        console.error("Failed to load vendors", err);
      }
    }

    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Vendors</h2>

        <Link
          to="/vendors/create"
          className="px-4 py-2 rounded-md bg-gradient-to-r from-[#6C5CE7] to-[#00C2A8] text-white text-sm"
        >
          + Add Vendor
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {vendors.map((v) => (
          <Card key={v.id}>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{v.name}</div>
                <div className="text-sm text-muted">{v.email}</div>
              </div>

              <Link
                to={`/vendors/${v.id}`}
                className="px-3 py-1 rounded border text-sm hover:bg-gray-50"
              >
                View
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
