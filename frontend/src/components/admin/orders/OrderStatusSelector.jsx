// src/components/admin/orders/OrderStatusSelector.jsx
import React from "react";

export const ORDER_STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "PREPARING", label: "Preparing" },
  { value: "READY", label: "Ready" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

export default function OrderStatusSelector({
  value,
  onChange,
  disabled = false,
  className = "",
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className={`rounded-lg border border-[#E6D5BC] bg-white px-3 py-2 text-xs font-semibold text-[#2A0808] outline-none transition focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {ORDER_STATUS_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}