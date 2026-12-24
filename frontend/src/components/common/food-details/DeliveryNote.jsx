// src/components/food-details/DeliveryNote.jsx
import React from "react";
import { Truck } from "lucide-react";

export default function DeliveryNote() {
  return (
    <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#F5EAD7] p-4">
      <Truck size={20} className="mt-1 shrink-0 text-[#B88625]" />

      <div>
        <p className="text-sm font-bold text-[#3B0D0C]">
          Fresh Delivery Guaranteed
        </p>
        <p className="mt-1 text-xs leading-6 text-[#8C7166]">
          Freshly prepared and carefully packed before delivery.
        </p>
      </div>
    </div>
  );
}