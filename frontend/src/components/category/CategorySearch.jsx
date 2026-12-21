// src/components/category/CategorySearch.jsx
// Search input — শুধু category-এর জন্য
// Props:
//   search    (string)   — search value
//   onSearch  (function) — setSearch

import React from "react";
import { Search } from "lucide-react";

export default function CategorySearch({ search, onSearch }) {
  return (
    <div className="relative max-w-sm">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />
      <input
        type="text"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search categories..."
        className="w-full rounded-xl border border-[#DFCBB0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#2B0707] outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
      />
    </div>
  );
}