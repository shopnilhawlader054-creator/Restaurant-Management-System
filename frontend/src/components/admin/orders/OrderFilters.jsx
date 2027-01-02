// src/components/admin/orders/OrderFilters.jsx
import React from "react";
import { Search, X } from "lucide-react";
import { ORDER_STATUS_OPTIONS } from "./OrderStatusSelector";

export default function OrderFilters({
  searchTerm,
  onSearch,
  statusFilter,
  onStatusFilter,
  dateFilter,
  onDateFilter,
  onReset,
}) {
  const hasFilters =
    searchTerm.trim() !== "" || statusFilter !== "ALL" || dateFilter !== "";

  return (
    <div className="mb-6 rounded-3xl border border-[#E6D5BC] bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Search */}
        <div className="relative md:col-span-6">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B49C8C]"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search by order number..."
            className="w-full rounded-xl border border-[#E6D5BC] bg-[#FFFCF7] py-3 pl-11 pr-4 text-sm text-[#230606] outline-none transition placeholder:text-[#A99A8A] focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20"
          />
        </div>

        {/* Status */}
        <div className="md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilter(e.target.value)}
            className="w-full rounded-xl border border-[#E6D5BC] bg-[#FFFCF7] px-4 py-3 text-sm font-semibold text-[#230606] outline-none transition focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20"
          >
            <option value="ALL">All Status</option>
            {ORDER_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="md:col-span-3">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => onDateFilter(e.target.value)}
            className="w-full rounded-xl border border-[#E6D5BC] bg-[#FFFCF7] px-4 py-3 text-sm font-semibold text-[#230606] outline-none transition focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20"
          />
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