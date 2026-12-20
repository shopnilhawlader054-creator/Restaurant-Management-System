// src/components/food/FoodForm.jsx
// Create/Edit form — শুধু food-এর জন্য
// Props:
//   form              (object)   — { name, description, price, category, is_available, image }
//   setForm           (function) — form আপডেট
//   categories        (array)    — dropdown options
//   submitting        (boolean)  — saving state
//   error             (string)   — formError
//   onSubmit          (function) — parent-এর handleSave
//   onCancel          (function) — modal বন্ধ
//   existingImageUrl  (string)   — edit-এ পুরনো image

import React, { useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import FoodImageUpload from "./FoodImageUpload";

export default function FoodForm({
  form,
  setForm,
  categories,
  submitting,
  error,
  onSubmit,
  onCancel,
  existingImageUrl,
}) {
  const [localError, setLocalError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, price, category } = form;

    if (!name.trim() || !price || !category) {
      setLocalError("Name, price, and category are required.");
      return;
    }
    if (Number(price) <= 0) {
      setLocalError("Price must be greater than 0.");
      return;
    }
    setLocalError("");
    onSubmit(); // parent-এর handleSave() কল
  };

  const shownError = localError || error;

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
      {/* Name */}
      <div>
        <label className="text-xs font-bold text-[#2B0707]">Food Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => {
            setForm({ ...form, name: e.target.value });
            if (localError) setLocalError("");
          }}
          disabled={submitting}
          placeholder="e.g. Mughlai Chicken"
          className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30 disabled:opacity-60"
        />
      </div>

      {/* Description */}
      <div>
        <label className="text-xs font-bold text-[#2B0707]">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={2}
          disabled={submitting}
          placeholder="Short description..."
          className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30 disabled:opacity-60"
        />
      </div>

      {/* Price + Category */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-[#2B0707]">Price ($)</label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            value={form.price}
            onChange={(e) => {
              setForm({ ...form, price: e.target.value });
              if (localError) setLocalError("");
            }}
            disabled={submitting}
            className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30 disabled:opacity-60"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-[#2B0707]">Category</label>
          <select
            value={form.category}
            onChange={(e) => {
              setForm({ ...form, category: e.target.value });
              if (localError) setLocalError("");
            }}
            disabled={submitting}
            className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30 disabled:opacity-60"
          >
            <option value="">Select category</option>
            {categories.length === 0 ? (
              <option value="" disabled>
                No categories available
              </option>
            ) : (
              categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* Image upload */}
      <FoodImageUpload
        image={form.image}
        onChange={(file) => setForm({ ...form, image: file })}
        existingUrl={existingImageUrl}
      />

      {/* Availability */}
      <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#3B1614]">
        <input
          type="checkbox"
          checked={form.is_available}
          onChange={(e) =>
            setForm({ ...form, is_available: e.target.checked })
          }
          disabled={submitting}
          className="h-4 w-4 rounded accent-[#4A0D0C]"
        />
        Available for ordering
      </label>

      {/* Error */}
      {shownError && (
        <p className="flex items-center gap-1 text-[11px] font-medium text-[#B3261E]">
          <AlertCircle className="h-3 w-3" /> {shownError}
        </p>
      )}

      {/* Buttons */}
      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-full border border-[#DFCBB0] px-4 py-2 text-xs font-semibold text-[#6B4E46] hover:bg-[#FAF3E8] disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#561412] px-4 py-2 text-xs font-bold text-[#FAF3E8] hover:bg-[#3B0D0C] disabled:opacity-50"
        >
          {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          {submitting ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}