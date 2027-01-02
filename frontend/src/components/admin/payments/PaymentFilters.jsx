// src/components/admin/payments/PaymentFilters.jsx
import React from "react";
import { X } from "lucide-react";
import { PAYMENT_STATUS_OPTIONS } from "./PaymentStatusSelector";

export const PAYMENT_METHOD_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "CARD", label: "Card" },
  { value: "MOBILE_BANKING", label: "Mobile Banking" },
];

export default function PaymentFilters({
  statusFilter,
  onStatusFilter,
  methodFilter,
  onMethodFilter,
  onReset,
}) {
  const hasFilters = statusFilter !== "ALL" || methodFilter !== "ALL";

  return (
    <div className="mb-6 rounded-3xl border border-[#E6D5BC] bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Status */}
        <div>
          <label className="mb-1.5 block text-[11px] font-semibold text-[#6B4E46]">
            Payment Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilter(e.target.value)}
            className="w-full rounded-xl border border-[#E6D5BC] bg-[#FFFCF7] px-4 py-3 text-sm font-semibold text-[#230606] outline-none transition focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20"
          >
            <option value="ALL">All Status</option>
            {PAYMENT_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Method */}
        <div>
          <label className="mb-1.5 block text-[11px] font-semibold text-[#6B4E46]">
            Payment Method
          </label>
          <select
            value={methodFilter}
            onChange={(e) => onMethodFilter(e.target.value)}
            className="w-full rounded-xl border border-[#E6D5BC] bg-[#FFFCF7] px-4 py-3 text-sm font-semibold text-[#230606] outline-none transition focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20"
          >
            <option value="ALL">All Methods</option>
            {PAYMENT_METHOD_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={onReset}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E1916] transition hover:text-[#B88625]"
        >
          <X size={14} />
          Reset Filters
        </button>
      )}
    </div>
  );
}