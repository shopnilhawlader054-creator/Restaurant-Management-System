// src/components/category/CategoryTable.jsx
// Category grid — শুধু category-এর জন্য
// Props:
//   categories   (array)    — filtered categories
//   onEdit       (function) — parent-এর openEdit(cat)
//   onDelete     (function) — parent-এর openDelete(cat)
//   deletingId   (number/null) — কোন card-এ spinner

import React from "react";
import { Flame, Pencil, Trash2, Loader2 } from "lucide-react";
import Reveal from "../common/Reveal";

export default function CategoryTable({
  categories,
  onEdit,
  onDelete,
  deletingId,
}) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((cat, index) => (
        <Reveal key={cat.id} delay={index * 50} duration={300}>
          <div className="group flex items-center justify-between rounded-2xl border border-[#E6D5BC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#E5B84B] hover:shadow-md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5B84B]/15 text-[#E5B84B]">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <span className="font-semibold text-[#2A0808]">
                  {cat.name}
                </span>
                {cat.food_count != null && (
                  <p className="text-[11px] text-[#6B4E46]">
                    {cat.food_count} food{cat.food_count === 1 ? "" : "s"}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {/* Edit — parent-এর openEdit(cat) */}
              <button
                onClick={() => onEdit(cat)}
                className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#FAF3E8] hover:text-[#561412]"
                aria-label="Edit"
              >
                <Pencil className="h-4 w-4" />
              </button>
              {/* Delete — parent-এর openDelete(cat) */}
              <button
                onClick={() => onDelete(cat)}
                disabled={deletingId === cat.id}
                className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#F7E8D0] hover:text-[#B3261E] disabled:opacity-50"
                aria-label="Delete"
              >
                {deletingId === cat.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}