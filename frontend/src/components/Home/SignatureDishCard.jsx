// src/components/home/SignatureDishCard.jsx
import React from "react";
import { ArrowRight } from "lucide-react";

export default function SignatureDishCard({ food, onNavigate }) {
  return (
    <div className="group relative flex h-full flex-col justify-between rounded-3xl bg-[#4E1210] p-6 text-[#FAF3E8] shadow-xl transition-transform duration-300 hover:-translate-y-1">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="max-w-[45%]">
            <h3
              onClick={() => onNavigate(`/foods/${food.id}`)}
              className="cursor-pointer text-xl font-bold leading-snug text-[#FAF3E8] transition-colors duration-200 hover:text-[#E5B84B]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {food.name}
            </h3>
          </div>

          <div className="-mt-10 h-24 w-24 shrink-0 rotate-6 overflow-hidden rounded-2xl border-2 border-[#E5B84B] bg-[#2A0808] shadow-lg">
            <img
              src={food.image}
              alt={food.name}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
          </div>

          <div className="text-right">
            <span className="block text-[10px] uppercase tracking-wider text-[#E2CEB5]">
              Price
            </span>
            <span className="text-lg font-extrabold text-[#FAF3E8]">
              ${Number(food.price).toFixed(2)}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#E8D7C5]">
          {food.description}
        </p>
      </div>

      <div className="mt-6 border-t border-[#FAF3E8]/15 pt-4">
        <button
          type="button"
          onClick={() => onNavigate(`/foods/${food.id}`)}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-4 py-2.5 text-xs font-bold text-[#2A0808] shadow transition duration-200 ease-out hover:bg-[#f3cb65] active:scale-95"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}