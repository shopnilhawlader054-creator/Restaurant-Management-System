// src/components/food-details/AvailabilityBadge.jsx
import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";

export default function AvailabilityBadge({ isAvailable }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider ${
        isAvailable
          ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border border-red-200 bg-red-50 text-red-700"
      }`}
    >
      {isAvailable ? (
        <>
          <CheckCircle2 size={15} />
          Available
        </>
      ) : (
        <>
          <XCircle size={15} />
          Out of Stock
        </>
      )}
    </span>
  );
}