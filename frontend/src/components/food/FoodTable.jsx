// src/components/food/FoodTable.jsx
// Food grid — শুধু food-এর জন্য
// Props:
//   foods         (array)    — filtered foods
//   categories    (array)    — categories.data
//   onEdit        (function) — parent-এর openEdit
//   onDelete      (function) — parent-এর openDelete
//   onView        (function) — parent-এর setDetailsFood
//   onToggle      (function) — parent-এর handleToggleAvailability
//   deletingId    (number/null) — কোন card-এ delete spinner
//   togglingId    (number/null) — কোন card-এ toggle spinner

import React from "react";
import Reveal from "../common/Reveal";
import FoodCard from "./FoodCard";

export default function FoodTable({
  foods,
  categories,
  onEdit,
  onDelete,
  onView,
  onToggle,
  deletingId,
  togglingId,
}) {
  // প্রতিটি food-এর category নাম বের করে
  const findCategory = (food) =>
    food.category_name ||
    categories.find((c) => c.id === food.category || c.id === food.category_id)
      ?.name;

  return (
    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {foods.map((food, index) => (
        <Reveal key={food.id} delay={index * 50} duration={300}>
          {/* FoodCard-এ food + categoryName + handlers + deleting/toggling */}
          <FoodCard
            food={food}
            categoryName={findCategory(food)}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
            onToggle={onToggle}
            deleting={deletingId}
            toggling={togglingId}
            canManage={true}
            showView={true}
          
          />
        </Reveal>
      ))}
    </div>
  );
}