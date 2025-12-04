import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiGet } from "../../lib/api";
import Card from "../../components/ui/card";

export default function VendorDetailsPage() {
  const { id } = useParams();
  const [vendor, setVendor] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await apiGet(`/vendors/${id}`);
        setVendor(data);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <div className="p-4">Loading vendor...</div>;
  if (!vendor) return <div className="p-4 text-red-600">Vendor not found</div>;

  return (
    <div className="space-y-6 p-4 max-w-2xl">
      <Card className="p-6">
        <h2 className="text-2xl font-semibold">{vendor.name}</h2>
        <p className="text-gray-600 mt-1">{vendor.email}</p>

        <div className="text-sm text-gray-500 mt-3">
          Joined: {vendor.createdAt ? new Date(vendor.createdAt).toLocaleString() : ""}
        </div>
      </Card>
    </div>
  );
}
