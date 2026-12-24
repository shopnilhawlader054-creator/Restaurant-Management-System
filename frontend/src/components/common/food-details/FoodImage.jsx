// src/components/food-details/FoodImage.jsx
import React from "react";

export default function FoodImage({ image, isAvailable }) {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[#E6D5BC] bg-white shadow-sm">
      <img
        src={image}
        alt="Food"
        className={`h-[350px] w-full object-cover transition duration-700 sm:h-[480px] ${
          !isAvailable ? "grayscale opacity-70" : ""
        }`}
      />

      {!isAvailable && (
        <span className="absolute left-5 top-5 rounded-full bg-[#230606]/90 px-4 py-2 text-xs font-bold text-[#FAF3E8]">
          Out of Stock
        </span>
      )}
    </div>
  );
}