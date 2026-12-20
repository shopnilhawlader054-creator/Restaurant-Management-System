// src/components/food/FoodFilters.jsx
// Search + Category + Availability filter — শুধু food-এর জন্য
// Props:
//   search               (string)   — search input value
//   onSearch             (function) — setSearch
//   categoryFilter       (string)   — "all" বা category id
//   onCategoryFilter     (function) — setCategoryFilter
//   availabilityFilter   (string)   — "all" | "available" | "unavailable"
//   onAvailabilityFilter (function) — setAvailabilityFilter
//   categories           (array)    — categories.data

import React from "react";
import { Search, Filter } from "lucide-react";

export default function FoodFilters({
  search,
  onSearch,
  categoryFilter,
  onCategoryFilter,
  availabilityFilter,
  onAvailabilityFilter,
  categories,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative min-w-[200px] flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search foods..."
          className="w-full rounded-xl border border-[#DFCBB0] bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
        />
      </div>

      {/* Category filter */}
      <select
        value={categoryFilter}
        onChange={(e) => onCategoryFilter(e.target.value)}
        className="rounded-xl border border-[#DFCBB0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
      >
        <option value="all">All Categories</option>
        {categories.length === 0 ? (
          <option value="" disabled>
            No categories available
          </option>
        ) : (
          categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))
        )}
      </select>

      {/* Availability filter */}
      <div className="flex items-center gap-1.5">
        <Filter className="h-4 w-4 text-[#6B4E46]" />
        {[
          { value: "all", label: "All" },
          { value: "available", label: "Available" },
          { value: "unavailable", label: "Unavailable" },
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => onAvailabilityFilter(opt.value)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              availabilityFilter === opt.value
                ? "bg-[#561412] text-[#FAF3E8]"
                : "border border-[#DFCBB0] bg-white text-[#6B4E46] hover:border-[#E5B84B]"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}