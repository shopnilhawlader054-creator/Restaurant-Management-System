// src/components/menu/MenuImage.jsx
// Food image + category icon fallback
// Props:
//   food  (object) — { image, name, category }

import React, { useState } from "react";
import {
  Utensils,
  Flame,
  Soup,
  Croissant,
  IceCream,
  GlassWater,
} from "lucide-react";

const CATEGORY_ICON = {
  1: Flame,
  2: Utensils,
  3: Soup,
  4: Croissant,
  5: IceCream,
  6: GlassWater,
};

export default function MenuImage({ food }) {
  const [failed, setFailed] = useState(false);
  const FallbackIcon = CATEGORY_ICON[food.category] || Utensils;

  if (!food.image || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#561412] to-[#2A0808] text-[#E5B84B]/70">
        <FallbackIcon className="h-12 w-12" />
      </div>
    );
  }

  return (
    <img
      src={food.image}
      alt={food.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
    />
  );
}