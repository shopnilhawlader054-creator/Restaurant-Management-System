// src/components/food/FoodImageUpload.jsx
// Image upload + preview — শুধু food-এর জন্য
// Props:
//   image       (File/null) — নতুন upload
//   onChange    (function)  — (file) => setForm({ image: file })
//   existingUrl (string)    — edit-এ পুরনো image URL

import React from "react";
import { Upload, Image as ImageIcon } from "lucide-react";

export default function FoodImageUpload({ image, onChange, existingUrl }) {
  const previewUrl = image ? URL.createObjectURL(image) : existingUrl;

  return (
    <div>
      <label className="text-xs font-bold text-[#2B0707]">Image</label>
      <div className="mt-1.5 flex items-start gap-3">
        {/* Preview */}
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#DFCBB0] bg-[#FAF3E8]">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <ImageIcon className="h-8 w-8 text-[#E5B84B]" />
          )}
        </div>

        {/* Upload button */}
        <div className="flex-1">
          <label
            htmlFor="food-image-upload"
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm font-semibold text-[#561412] transition hover:border-[#E5B84B] hover:bg-[#FAF3E8]"
          >
            <Upload className="h-4 w-4" />
            {image ? "Change Image" : "Upload Image"}
          </label>
          <input
            id="food-image-upload"
            type="file"
            accept="image/*"
            onChange={(e) => onChange(e.target.files?.[0] || null)}
            className="hidden"
          />
          <p className="mt-1 text-[11px] text-[#6B4E46]">
            JPG, PNG, or WEBP. Max 5MB.
          </p>
        </div>
      </div>
    </div>
  );
}