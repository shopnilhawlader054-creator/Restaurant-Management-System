// src/components/food-details/FoodInfo.jsx
import React from "react";

export default function FoodInfo({ food }) {
  return (
    <div className="mt-5">
      {/* Name */}
      <h1
        className="text-4xl font-bold leading-tight text-[#230606] sm:text-5xl"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {food.name}
      </h1>

      {/* Price */}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <span
          className="text-4xl font-bold text-[#6E1916]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          ${Number(food.price).toFixed(2)}
        </span>
      </div>

      <div className="my-7 border-t border-[#E6D5BC]" />

      {/* Description */}
      <p className="text-sm leading-8 text-[#806A5F]">{food.description}</p>
    </div>
  );
}