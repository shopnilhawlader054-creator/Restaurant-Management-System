// src/components/menu/MenuFilter.jsx
// Search + Sort — top bar
// Props:
//   search        (string)   — search value
//   onSearch      (function) — (value) => setSearch
//   sortBy        (string)   — current sort
//   onSortChange  (function) — (value) => setSortBy
//   sortOptions   (array)    — [{ value, label }]

import React from "react";
import { Search, X } from "lucide-react";

export default function MenuFilter({
  search,
  onSearch,
  sortBy,
  onSortChange,
  sortOptions,
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      {/* Search */}
      <div className="relative w-full md:max-w-sm">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B4E46]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search dishes"
          aria-label="Search dishes"
          className="w-full rounded-full border border-[#E6D5BC] bg-white py-2.5 pl-11 pr-10 text-sm text-[#2A0808] outline-none transition placeholder:text-[#9A8178] focus:border-[#E5B84B] focus:ring-2 focus:ring-[#E5B84B]/40"
        />
        {search && (
          <button
            type="button"
            onClick={() => onSearch("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#6B4E46] transition hover:bg-[#FAF3E8]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Sort */}
      <label className="flex items-center gap-3 text-sm font-medium text-[#5E433B]">
        <span>Sort by</span>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="rounded-full border border-[#E6D5BC] bg-white px-4 py-2.5 text-sm text-[#2A0808] outline-none transition focus:border-[#E5B84B] focus:ring-2 focus:ring-[#E5B84B]/40"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}