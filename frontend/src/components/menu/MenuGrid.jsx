// src/components/menu/MenuGrid.jsx
import React from "react";
import Reveal from "../common/Reveal";
import MenuCard from "./MenuCard";

export default function MenuGrid({
  productDetails,
  foods,
  quantities,
  onQuantityChange,
  onAddToCart,
  addingId,
  
}) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {foods.map((food, index) => (
        <Reveal
          key={food.id}
          duration={400}
          delay={(index % 4) * 100}
          className="h-full"
        >
          <MenuCard
          productDetails={productDetails}
            food={food}
            quantity={quantities[food.id] ?? 1}
            onQuantityChange={onQuantityChange}
            onAddToCart={onAddToCart}
            adding={addingId === food.id}
          />
        </Reveal>
      ))}
    </div>
  );
}