// src/components/orders/OrdersFilterBar.jsx
import React from "react";
import { Search } from "lucide-react";

export const FILTER_OPTIONS = [
  "ALL",
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "READY",
  "DELIVERED",
  "CANCELLED",
];

export default function OrdersFilterBar({
  searchTerm,
  onSearch,
  activeFilter,
  onFilterChange,
  filteredCount,
}) {
  return (
    <div className="mb-6 rounded-3xl border border-[#E6D5BC] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3
            className="text-2xl font-bold text-[#230606]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Order History
          </h3>
          <p className="mt-1 text-xs text-[#9B8276]">
            {filteredCount} orders found
          </p>
        </div>

        <div className="relative w-full lg:max-w-sm">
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
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {FILTER_OPTIONS.map((filter) => (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition ${
              activeFilter === filter
                ? "bg-[#6E1916] text-white shadow-md"
                : "bg-[#F5EAD7] text-[#806A5F] hover:bg-[#EBDCC3]"
            }`}
          >
            {filter === "ALL" ? "All Orders" : filter.replace("_", " ")}
          </button>
        ))}
      </div>
    </div>
  );
}