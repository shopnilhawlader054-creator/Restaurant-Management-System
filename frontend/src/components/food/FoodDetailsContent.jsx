// src/components/food/FoodDetailsContent.jsx
// Details modal-এর content — শুধু food-এর জন্য
// Props:
//   food          (object) — { image, name, price, is_available, description }
//   categoryName  (string) — category নাম

import React from "react";
import { Utensils } from "lucide-react";

export default function FoodDetailsContent({ food, categoryName }) {
  if (!food) return null;

  return (
    <>
      {/* Image */}
      <div className="mt-4 h-48 overflow-hidden rounded-2xl bg-[#FAF3E8]">
        {food.image ? (
          <img
            src={food.image}
            alt={food.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#E5B84B]">
            <Utensils className="h-12 w-12" />
          </div>
        )}
      </div>

      {/* Info */}
      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-[#6B4E46]">Name</dt>
          <dd className="font-semibold text-[#2A0808]">{food.name}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#6B4E46]">Category</dt>
          <dd className="font-semibold text-[#2A0808]">
            {categoryName || "—"}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#6B4E46]">Price</dt>
          <dd className="font-bold text-[#561412]">
            ${Number(food.price).toFixed(2)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#6B4E46]">Availability</dt>
          <dd
            className={`font-semibold ${
              food.is_available ? "text-[#7DD3A8]" : "text-[#B3261E]"
            }`}
          >
            {food.is_available ? "Available" : "Unavailable"}
          </dd>
        </div>
      </dl>

      {/* Description */}
      {food.description && (
        <div className="mt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6B4E46]">
            Description
          </p>
          <p className="mt-1 text-sm text-[#2A0808]">{food.description}</p>
        </div>
      )}
    </>
  );
}