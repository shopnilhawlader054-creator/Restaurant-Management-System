// src/components/admin/tables/TableStatusSelector.jsx
import React from "react";

const STATUS_OPTIONS = [
  { value: "AVAILABLE", label: "Available" },
  { value: "RESERVED", label: "Reserved" },
  { value: "OCCUPIED", label: "Occupied" },
];

export default function TableStatusSelector({
  value,
  onChange,
  disabled = false,
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="w-full rounded-lg border border-[#E6D5BC] bg-white px-3 py-2 text-xs font-semibold text-[#2A0808] outline-none transition focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {STATUS_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}