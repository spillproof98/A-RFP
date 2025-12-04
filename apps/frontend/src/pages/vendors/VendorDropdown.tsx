import React from "react";

export default function VendorDropdown({ vendors, value, onChange }: any) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border rounded p-2"
    >
      <option value="">Select vendor…</option>
      {vendors.map((v: any) => (
        <option key={v.id} value={v.id}>
          {v.name} — {v.email}
        </option>
      ))}
    </select>
  );
}
