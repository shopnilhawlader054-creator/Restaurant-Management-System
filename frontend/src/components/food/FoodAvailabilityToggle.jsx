// src/components/food/FoodAvailabilityToggle.jsx
// Available/Unavailable বাটন — শুধু food-এর জন্য
// Props:
//   food      (object)   — { id, is_available }
//   onToggle  (function) — ক্লিক করলে parent-এর handleToggleAvailability(food)
//   updating  (boolean)  — spinner দেখানোর জন্য (togglingId === food.id)

import React from "react";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";

export default function FoodAvailabilityToggle({ food, onToggle, updating }) {
  return (
    <button
      type="button"
      onClick={() => onToggle(food)}
      disabled={updating}
      title={food.is_available ? "Mark as Unavailable" : "Mark as Available"}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase transition disabled:opacity-50 ${
        food.is_available
          ? "bg-[#7DD3A8]/15 text-[#7DD3A8] hover:bg-[#7DD3A8]/25"
          : "bg-[#B3261E]/15 text-[#FCA5A5] hover:bg-[#B3261E]/25"
      }`}
    >
      {updating ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : food.is_available ? (
        <CheckCircle2 className="h-3 w-3" />
      ) : (
        <XCircle className="h-3 w-3" />
      )}
      {food.is_available ? "Available" : "Unavailable"}
    </button>
  );
}