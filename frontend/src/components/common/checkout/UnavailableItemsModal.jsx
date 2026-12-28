// src/components/checkout/UnavailableItemsModal.jsx
import React from "react";
import { AlertTriangle, ShoppingBag, Trash2, Loader2 } from "lucide-react";
import Modal from "../Modal";

export default function UnavailableItemsModal({
  open,
  items = [],
  onClose,
  onGoToCart,
  onRemove,
  removingId = null,
}) {
  return (
    <Modal
      open={open}
      title="Some items are unavailable"
      onClose={onClose}
    >
      <div className="mt-4 space-y-4">
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p className="text-sm leading-6 text-amber-800">
            Please remove these items from your cart before placing an order:
          </p>
        </div>

        {items.length > 0 && (
          <ul className="space-y-2">
            {items.map((item, index) => (
              <li
                key={item.id ?? index}
                className="flex items-center gap-3 rounded-xl bg-[#FAF3E8] px-4 py-3 text-sm font-semibold text-[#3B0D0C]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B88625]" />
                <span className="flex-1 truncate">
                  {item.food_name ?? item?? "Unavailable item"}
                </span>

                {onRemove && (
                  <button
                    type="button"
                    onClick={() => onRemove(item)}
                    disabled={removingId === item.id}
                    aria-label={`Remove ${item.food_name ?? item.name ?? "item"}`}
                    title="Remove item"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 transition hover:border-red-300 hover:bg-red-100 hover:text-red-700 disabled:opacity-50"
                  >
                    {removingId === item.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={onGoToCart}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#6E1916] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#4E1210]"
          >
            <ShoppingBag size={17} />
            Go to Cart
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-[#E6D5BC] bg-white px-5 py-3 text-sm font-bold text-[#6E1916] transition hover:bg-[#FAF3E8]"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}