import React, { useEffect, useState, useRef, useCallback, useMemo } from "react";
import { foodOperation } from "../../Helpers/foodOparation";
import { useAuth } from "../../context/AuthContext";
import { foodOperation } from "../../Helpers/foodOparation";
import {
  Crown,
  Utensils,
  Plus,
  Pencil,
  Trash2,
  Search,
  AlertCircle,
  Loader2,
  X,
  Eye,
  CheckCircle2,
  XCircle,
  Upload,
  Image as ImageIcon,
  Filter,
} from "lucide-react";

import { foodService } from "../../services/foodService";
import { categoryService } from "../../services/categoryService";
import { useAuth } from "../../context/AuthContext";

const{ removeFoodFromState,foods} = useAuth()
/* =========================================================
   REVEAL WRAPPER
========================================================= */
function Reveal({ children, delay = 0, duration = 400, className = "" }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
      style={{ transitionDuration: `${duration}ms`, transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: FoodAvailabilityToggle
========================================================= */
function FoodAvailabilityToggle({ food, onToggle, updating }) {
  return (
    <button
      type="button"
      onClick={() => onToggle(food)}
      disabled={updating}
      title={food.is_available ? "Mark as Unavailable" : "Mark as Available"}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase transition disabled:opacity-50 ${
        food.is_available
          ? "bg-[#7DD3A8]/15 text-[#7DD3A8] hover:bg-[#7DD3A8]/25"
          : "bg-[#B3261E]/15 text-[#FCA5A5] hover:bg-[#B3261E]/25"
      }`}
    >
      {updating ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : food.is_available ? (
        <CheckCircle2 className="h-3 w-3" />
      ) : (
        <XCircle className="h-3 w-3" />
      )}
      {food.is_available ? "Available" : "Unavailable"}
    </button>
  );
}

/* =========================================================
   SUB-COMPONENT: FoodCard
========================================================= */
function FoodCard({ food, categoryName, onEdit, onDelete, onView, onToggle, deleting, toggling }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-40 overflow-hidden bg-[#FAF3E8]">
        {food.image ? (
          <img
            src={food.image}
            alt={food.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#E5B84B]">
            <Utensils className="h-10 w-10" />
          </div>
        )}

        {/* View details overlay button */}
        <button
          onClick={() => onView(food)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#2A0808]/70 text-[#FAF3E8] backdrop-blur-sm transition hover:bg-[#561412]"
          aria-label="View details"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-[#2A0808]">{food.name}</h3>
          <FoodAvailabilityToggle
            food={food}
            onToggle={onToggle}
            updating={toggling === food.id}
          />
        </div>

        <p className="mt-1 text-xs text-[#6B4E46]">{categoryName || "—"}</p>

        <p className="mt-3 text-lg font-extrabold text-[#561412]">
          ${Number(food.price).toFixed(2)}
        </p>

        <div className="mt-4 flex items-center justify-end gap-1.5">
          <button
            onClick={() => onEdit(food)}
            className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#FAF3E8] hover:text-[#561412]"
            aria-label="Edit"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(food)}
            disabled={deleting === food.id}
            className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#F7E8D0] hover:text-[#B3261E] disabled:opacity-50"
            aria-label="Delete"
          >
            {deleting === food.id ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: FoodTable (grid of FoodCards)
========================================================= */
function FoodTable({ foods, categories, onEdit, onDelete, onView, onToggle, deletingId, togglingId }) {
  const findCategory = (food) =>
    food.category_name ||
    categories.find((c) => c.id === food.category || c.id === food.category_id)?.name;

  return (
    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {foods.map((food, index) => (
        <Reveal key={food.id} delay={index * 50} duration={300}>
          <FoodCard
            food={food}
            categoryName={findCategory(food)}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
            onToggle={onToggle}
            deleting={deletingId}
            toggling={togglingId}
          />
        </Reveal>
      ))}
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: FoodImageUpload
========================================================= */
function FoodImageUpload({ image, onChange, existingUrl }) {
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

/* =========================================================
   SUB-COMPONENT: FoodForm
========================================================= */
function FoodForm({ form, setForm, categories, submitting, error, onSubmit, onCancel, existingImageUrl }) {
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
    onSubmit();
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
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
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
          onChange={(e) => setForm({ ...form, is_available: e.target.checked })}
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

/* =========================================================
   SUB-COMPONENT: FoodDetailsModal
========================================================= */
function FoodDetailsModal({ food, categoryName, onClose }) {
  if (!food) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E6D5BC] bg-[#FCF5E8] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3
            className="text-xl font-bold text-[#2A0808]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Food Details
          </h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#6B4E46] hover:bg-[#FAF3E8]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image */}
        <div className="mt-4 h-48 overflow-hidden rounded-2xl bg-[#FAF3E8]">
          {food.image ? (
            <img
              src={food.image}
              alt={food.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#E5B84B]">
              <Utensils className="h-12 w-12" />
            </div>
          )}
        </div>

        {/* Info */}
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-[#6B4E46]">Name</dt>
            <dd className="font-semibold text-[#2A0808]">{food.name}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6B4E46]">Category</dt>
            <dd className="font-semibold text-[#2A0808]">
              {categoryName || "—"}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6B4E46]">Price</dt>
            <dd className="font-bold text-[#561412]">
              ${Number(food.price).toFixed(2)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6B4E46]">Availability</dt>
            <dd
              className={`font-semibold ${
                food.is_available ? "text-[#7DD3A8]" : "text-[#B3261E]"
              }`}
            >
              {food.is_available ? "Available" : "Unavailable"}
            </dd>
          </div>
        </dl>

        {food.description && (
          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B4E46]">
              Description
            </p>
            <p className="mt-1 text-sm text-[#2A0808]">{food.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: FoodDeleteDialog
========================================================= */
function FoodDeleteDialog({ food, onClose, onConfirm, deleting, error }) {
  if (!food) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-3xl border border-[#E6D5BC] bg-[#FCF5E8] p-6 shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B3261E]/15 text-[#B3261E]">
            <Trash2 className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3
              className="text-lg font-bold text-[#2A0808]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Delete Food?
            </h3>
            <p className="mt-1 text-sm text-[#6B4E46]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#2A0808]">
                "{food.name}"
              </span>
              ? This action cannot be undone.
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-3.5 py-2.5 text-xs font-medium text-[#6E1916]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            disabled={deleting}
            className="rounded-full border border-[#DFCBB0] px-4 py-2 text-xs font-semibold text-[#6B4E46] hover:bg-[#FAF3E8] disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={deleting}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#B3261E] px-4 py-2 text-xs font-bold text-[#FAF3E8] hover:bg-[#8C1D18] disabled:opacity-50"
          >
            {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: FoodFilters
========================================================= */
function FoodFilters({ search, onSearch, categoryFilter, onCategoryFilter, availabilityFilter, onAvailabilityFilter, categories }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative min-w-[200px] flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search foods..."
          className="w-full rounded-xl border border-[#DFCBB0] bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
        />
      </div>

      {/* Category filter */}
      <select
        value={categoryFilter}
        onChange={(e) => onCategoryFilter(e.target.value)}
        className="rounded-xl border border-[#DFCBB0] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
      >
        <option value="all">All Categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {/* Availability filter */}
      <div className="flex items-center gap-1.5">
        <Filter className="h-4 w-4 text-[#6B4E46]" />
        {[
          { value: "all", label: "All" },
          { value: "available", label: "Available" },
          { value: "unavailable", label: "Unavailable" },
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => onAvailabilityFilter(opt.value)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              availabilityFilter === opt.value
                ? "bg-[#561412] text-[#FAF3E8]"
                : "border border-[#DFCBB0] bg-white text-[#6B4E46] hover:border-[#E5B84B]"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN COMPONENT: FoodManagement
========================================================= */
const EMPTY_FORM = {
  name: "",
  description: "",
  price: "",
  category: "",
  is_available: true,
  image: null,
};

export default function FoodManagement() {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filters (local)
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");

  // Add/Edit modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  // Delete dialog
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Per-card states
  const [deletingId, setDeletingId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  // Details modal
  const [detailsFood, setDetailsFood] = useState(null);

  /* ---------- Fetch foods + categories ---------- */
  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [foodsRes, catsRes] = await Promise.all([
        foodService.getAll(),
        categoryService.getAll(),
      ]);
      setFoods(foodsRes.data?.results || foodsRes.data || []);
      setCategories(catsRes.data?.results || catsRes.data || []);
    } catch (err) {
      const data = err?.response?.data;
      setError(
        data?.detail ||
          err?.message ||
          "Failed to load foods. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  /* ---------- Open modal ---------- */
  const openCreate = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, category: categories[0]?.id || "" });
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (food) => {
    setEditing(food);
    setForm({
      name: food.name,
      description: food.description || "",
      price: food.price,
      category: food.category || food.category_id || "",
      is_available: food.is_available,
      image: null,
    });
    setFormError("");
    setModalOpen(true);
  };

  /* ---------- Save (create/update) ---------- */
  const handleSave = async () => {
    setSaving(true);
    setFormError("");

    const fd = new FormData();
    fd.append("name", form.name.trim());
    fd.append("description", form.description.trim());
    fd.append("price", String(form.price));
    fd.append("category", String(form.category));
    fd.append("is_available", form.is_available ? "true" : "false");
    if (form.image) fd.append("image", form.image);

    try {
      if (editing) {
        await foodService.patch(editing.id, fd);
      } else {
        await foodService.create(fd);
      }
      setModalOpen(false);
      setEditing(null);
      fetchAll();
    } catch (err) {
      const data = err?.response?.data;
      const firstKey = data && Object.keys(data)[0];
      const msg =
        data?.[firstKey]?.[0] ||
        data?.detail ||
        "Save failed. Please try again.";
      setFormError(msg);
    } finally {
      setSaving(false);
    }
  };

  /* ---------- Toggle availability ---------- */
  const handleToggleAvailability = async (food) => {
    setTogglingId(food.id);
    try {
      await foodService.patch(food.id, {
        is_available: !food.is_available,
      });
      // Optimistic update
      setFoods((prev) =>
        prev.map((f) =>
          f.id === food.id ? { ...f, is_available: !f.is_available } : f
        )
      );
    } catch (err) {
      setError(
        err?.response?.data?.detail || "Failed to update availability."
      );
    } finally {
      setTogglingId(null);
    }
  };

  /* ---------- Delete (open dialog) ---------- */
  const openDelete = (food) => {
    setDeleteTarget(food);
    setDeleteError("");
  };

  /* ---------- Delete confirm ---------- */
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeletingId(deleteTarget.id);
    setDeleteError("");
    try {
      await foodService.delete(deleteTarget.id);
      setDeleteTarget(null);
      fetchAll();
    } catch (err) {
      setDeleteError(
        err?.response?.data?.detail || "Delete failed. Please try again."
      );
    } finally {
      setDeleting(false);
      setDeletingId(null);
    }
  };

  /* ---------- Local filtering ---------- */
  const filtered = useMemo(() => {
    return foods.filter((f) => {
      const q = search.toLowerCase();
      const matchesSearch =
        f.name?.toLowerCase().includes(q) ||
        f.description?.toLowerCase().includes(q);

      const matchesCategory =
        categoryFilter === "all" ||
        String(f.category || f.category_id) === String(categoryFilter);

      const matchesAvailability =
        availabilityFilter === "all" ||
        (availabilityFilter === "available" && f.is_available) ||
        (availabilityFilter === "unavailable" && !f.is_available);

      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }, [foods, search, categoryFilter, availabilityFilter]);

  const findCategoryName = (food) =>
    food.category_name ||
    categories.find(
      (c) => c.id === food.category || c.id === food.category_id
    )?.name;

  return (
    <div
      className="min-h-screen bg-[#FAF3E8] text-[#2A0808] selection:bg-[#E5B84B] selection:text-[#2A0808]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >


      {/* =========================================================
          HERO
      ========================================================= */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#230606] via-[#3B0D0C] to-[#561412] text-[#FAF3E8]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full border border-[#E5B84B]/20" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-[320px] w-[320px] rounded-full border border-[#E5B84B]/15" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
          <Reveal>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#4A1110]/70 px-3.5 py-1 text-xs font-medium tracking-wider text-[#E5B84B]">
              <Utensils className="h-3.5 w-3.5" />
              MENU ITEMS
            </span>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1
                  className="text-3xl font-bold leading-tight text-[#FAF3E8] sm:text-4xl lg:text-5xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Manage <span className="text-[#E5B84B]">Foods</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E2CEB5]">
                  Add, edit, or remove food items with prices and availability.
                </p>
              </div>
              <button
                onClick={openCreate}
                className="inline-flex items-center gap-2 rounded-full bg-[#E5B84B] px-5 py-2.5 text-sm font-bold text-[#2A0808] shadow-xl transition hover:bg-[#f2ca63]"
              >
                <Plus className="h-4 w-4" />
                Add Food
              </button>
            </div>
          </Reveal>
        </div>

        <div className="relative h-6 w-full bg-[#FAF3E8]">
          <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#FAF3E8] bg-[#561412] text-[#E5B84B]">
            <Utensils className="h-4 w-4" />
          </div>
        </div>
      </header>

      {/* =========================================================
          CONTENT
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Filters */}
        <Reveal>
          <FoodFilters
            search={search}
            onSearch={setSearch}
            categoryFilter={categoryFilter}
            onCategoryFilter={setCategoryFilter}
            availabilityFilter={availabilityFilter}
            onAvailabilityFilter={setAvailabilityFilter}
            categories={categories}
          />
        </Reveal>

        {/* Fetch error */}
        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        {loading ? (
          <div className="mt-12 flex items-center justify-center text-[#6B4E46]">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading foods...
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#E6D5BC] bg-white/60 p-10 text-center">
            <Utensils className="mx-auto h-10 w-10 text-[#E5B84B]" />
            <p className="mt-3 text-sm text-[#6B4E46]">
              {foods.length === 0
                ? "No foods yet. Add your first food item."
                : "No foods match your filters."}
            </p>
            {foods.length === 0 && (
              <button
                onClick={openCreate}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#561412] px-5 py-2.5 text-sm font-bold text-[#FAF3E8] transition hover:bg-[#3B0D0C]"
              >
                <Plus className="h-4 w-4" />
                Add Food
              </button>
            )}
          </div>
        ) : (
          <FoodTable
            foods={filtered}
            categories={categories}
            onEdit={openEdit}
            onDelete={openDelete}
            onView={setDetailsFood}
            onToggle={handleToggleAvailability}
            deletingId={deletingId}
            togglingId={togglingId}
          />
        )}
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="bg-[#230606] text-[#E2CEB5]">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-3">
              <Crown className="h-6 w-6 text-[#E5B84B]" />
              <span
                className="text-lg font-bold text-[#FAF3E8]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                RestoFlow
              </span>
            </div>
            <p className="text-xs text-[#B69B84]">
              © {new Date().getFullYear()} RestoFlow Admin. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* =========================================================
          MODALS
      ========================================================= */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E6D5BC] bg-[#FCF5E8] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3
                className="text-xl font-bold text-[#2A0808]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {editing ? "Edit Food" : "Add Food"}
              </h3>
              <button
                onClick={() => {
                  setModalOpen(false);
                  setEditing(null);
                }}
                disabled={saving}
                className="rounded-lg p-1.5 text-[#6B4E46] hover:bg-[#FAF3E8] disabled:opacity-50"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <FoodForm
              form={form}
              setForm={setForm}
              categories={categories}
              submitting={saving}
              error={formError}
              onSubmit={handleSave}
              onCancel={() => {
                setModalOpen(false);
                setEditing(null);
              }}
              existingImageUrl={editing?.image}
            />
          </div>
        </div>
      )}

      <FoodDetailsModal
        food={detailsFood}
        categoryName={detailsFood ? findCategoryName(detailsFood) : ""}
        onClose={() => setDetailsFood(null)}
      />

      <FoodDeleteDialog
        food={deleteTarget}
        onClose={() => {
          if (!deleting) {
            setDeleteTarget(null);
            setDeleteError("");
          }
        }}
        onConfirm={confirmDelete}
        deleting={deleting}
        error={deleteError}
      />
    </div>
  );
}