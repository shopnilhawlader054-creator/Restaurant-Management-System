// src/components/admin/tables/TableForm.jsx
import React, { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import TableStatusSelector from "./TableStatusSelector";

export default function TableForm({
  initialData = null,
  onSubmit,
  onCancel,
  isSubmitting = false,
  mode = "add",
}) {
  const [formData, setFormData] = useState({
    table_number: "",
    capacity: "",
    status: "AVAILABLE",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        table_number: initialData.table_number ?? "",
        capacity: initialData.capacity ?? "",
        status: initialData.status ?? "AVAILABLE",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleStatusChange = (value) => {
    setFormData((prev) => ({ ...prev, status: value }));
  };

  const validate = () => {
    const next = {};
    if (!formData.table_number) {
      next.table_number = "Table number is required.";
    } else if (Number(formData.table_number) <= 0) {
      next.table_number = "Table number must be greater than 0.";
    }
    if (!formData.capacity) {
      next.capacity = "Capacity is required.";
    } else if (Number(formData.capacity) <= 0) {
      next.capacity = "Capacity must be greater than 0.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit?.({
      table_number: Number(formData.table_number),
      capacity: Number(formData.capacity),
      status: formData.status,
    });
  };

  const inputClass =
    "w-full rounded-xl border border-[#E6D5BC] bg-white px-4 py-3 text-sm text-[#230606] outline-none transition placeholder:text-[#A99A8A] focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20";
  const labelClass = "mb-2 block text-sm font-semibold text-[#3B0D0C]";

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-5">
      {/* Table Number */}
      <div>
        <label className={labelClass}>
          Table Number <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="table_number"
          value={formData.table_number}
          onChange={handleChange}
          min="1"
          placeholder="e.g. 1"
          className={inputClass}
        />
        {errors.table_number && (
          <p className="mt-1 text-xs text-red-500">{errors.table_number}</p>
        )}
      </div>

      {/* Capacity */}
      <div>
        <label className={labelClass}>
          Capacity <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="capacity"
          value={formData.capacity}
          onChange={handleChange}
          min="1"
          placeholder="e.g. 4"
          className={inputClass}
        />
        {errors.capacity && (
          <p className="mt-1 text-xs text-red-500">{errors.capacity}</p>
        )}
      </div>

      {/* Status */}
      <div>
        <label className={labelClass}>Status</label>
        <TableStatusSelector
          value={formData.status}
          onChange={handleStatusChange}
          disabled={isSubmitting}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-xl border border-[#E6D5BC] bg-white px-5 py-2.5 text-sm font-semibold text-[#6E1916] transition hover:bg-[#FAF3E8] disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center gap-2 rounded-xl bg-[#6E1916] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#4E1210] disabled:opacity-50"
        >
          {isSubmitting && <Loader2 size={15} className="animate-spin" />}
          {mode === "edit" ? "Update Table" : "Create Table"}
        </button>
      </div>
    </form>
  );
}