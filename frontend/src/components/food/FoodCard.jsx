// src/components/food/FoodCard.jsx
// Food card — শুধু food-এর জন্য
// Props:
//   food          (object)        — { id, name, image, price, is_available }
//   categoryName  (string)        — category নাম
//   onEdit        (function)      — parent-এর openEdit(food)
//   onDelete      (function)      — parent-এর openDelete(food)
//   onView        (function)      — parent-এর setDetailsFood(food)
//   onToggle      (function)      — parent-এর handleToggleAvailability(food)
//   deleting      (number | null) — delete spinner ID (deletingId)
//   toggling      (number | null) — toggle spinner ID (togglingId)
//   canManage     (boolean)       — true হলে toggle, edit ও delete দেখাবে (default: false)
//   showView      (boolean)       — true হলে View details (Eye) বাটন দেখাবে (default: true)

import React from "react";
import { Utensils, Eye, Pencil, Trash2, Loader2 } from "lucide-react";
import FoodAvailabilityToggle from "./FoodAvailabilityToggle";

export default function FoodCard({
  food,
  categoryName,
  onEdit,
  onDelete,
  onView,
  onToggle,
  deleting = null,
  toggling = null,
  canManage = false,
  showView = true,
}) {
  const numericPrice = Number(food?.price);
  const formattedPrice = Number.isFinite(numericPrice)
    ? numericPrice.toFixed(2)
    : "0.00";

  return (
    <div className="group overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Image */}
      <div className="relative h-40 overflow-hidden bg-[#FAF3E8]">
        {food.image ? (
          <img
            src={food.image}
            alt={food.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#E5B84B]">
            <Utensils className="h-10 w-10" />
          </div>
        )}

        {/* View details button */}
        {showView && (
          <button
            type="button"
            onClick={() => onView?.(food)}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#2A0808]/70 text-[#FAF3E8] backdrop-blur-sm transition hover:bg-[#561412]"
            aria-label="View details"
          >
            <Eye className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-[#2A0808]">{food.name}</h3>

          {canManage && (
            <FoodAvailabilityToggle
              food={food}
              onToggle={onToggle}
              updating={toggling === food.id}
            />
          )}
        </div>

        <p className="mt-1 text-xs text-[#6B4E46]">{categoryName || "—"}</p>

        <p className="mt-3 text-lg font-extrabold text-[#561412]">
          ${formattedPrice}
        </p>

        {canManage && (
          <div className="mt-4 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => onEdit?.(food)}
              className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#FAF3E8] hover:text-[#561412]"
              aria-label="Edit"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete?.(food)}
              disabled={deleting === food.id}
              className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#F7E8D0] hover:text-[#B3261E] disabled:opacity-50"
              aria-label="Delete"
            >
              {deleting === food.id ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}