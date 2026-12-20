
// src/pages/admin/FoodManagement.jsx
// Main page — state + API + layout

import React, { useState, useMemo } from "react";
import { Utensils, Plus } from "lucide-react";

// common
import Reveal from "../../components/common/Reveal";
import LoadingState from "../../components/common/LoadingState";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import EmptyState from "../../components/common/EmptyState";
import ErrorBanner from "../../components/common/ErrorBanner";

// food-specific
import FoodFilters from "../../components/food/FoodFilters";
import FoodTable from "../../components/food/FoodTable";
import FoodForm from "../../components/food/FoodForm";
import FoodDetailsContent from "../../components/food/FoodDetailsContent";

// auth + api
import { useAuth } from "../../context/AuthContext";
import { foodOperation } from "../../Helpers/foodOparation";

const EMPTY_FORM = {
  name: "",
  description: "",
  price: "",
  category: "",
  is_available: true,
  image: null,
};

export default function FoodManagement() {
  // =========================================================
  // useAuth — foods + categories state
  // =========================================================
  // foods    = { data: [], loading: true, error: "" }
  // categories = { data: [], loading: true, error: "" }
  const { foods, removeFoodFromState, fetchFoods, categories } = useAuth();

  // =========================================================
  // Local UI state
  // =========================================================
  // Filters
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");

  // Add/Edit modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null); // null = create, object = edit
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

  // =========================================================
  // Handlers
  // =========================================================

  /* ---------- Open Add modal ---------- */
  const openCreate = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, category: categories.data[0]?.id || "" });
    setFormError("");
    setModalOpen(true);
  };

  /* ---------- Open Edit modal ---------- */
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

  /* ---------- Save (create/update) via foodOperation ---------- */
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
        await foodOperation({ action: "update", id: editing.id, data: fd });
      } else {
        await foodOperation({ action: "create", data: fd });
      }
      setModalOpen(false);
      setEditing(null);
      fetchFoods();
    } catch (err) {
      setFormError(err?.message || "Save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  /* ---------- Toggle availability (PUT — পুরো object) ---------- */
  const handleToggleAvailability = async (food) => {
    setTogglingId(food.id);
    try {
      const payload = {
        name: food.name,
        description: food.description || "",
        price: food.price,
        category: food.category || food.category_id,
        is_available: !food.is_available,
      };
      await foodOperation({ action: "update", id: food.id, data: payload });
      fetchFoods();
    } catch (err) {
      console.error(err?.message || "Failed to update availability.");
    } finally {
      setTogglingId(null);
    }
  };

  /* ---------- Open delete dialog ---------- */
  const openDelete = (food) => {
    setDeleteTarget(food);
    setDeleteError("");
  };

  /* ---------- Delete confirm via foodOperation ---------- */
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeletingId(deleteTarget.id);
    setDeleteError("");
    try {
      await foodOperation({ action: "delete", id: deleteTarget.id });
      removeFoodFromState(deleteTarget.id);
      setDeleteTarget(null);
    } catch (err) {
      setDeleteError(err?.message || "Delete failed. Please try again.");
    } finally {
      setDeleting(false);
      setDeletingId(null);
    }
  };

  // =========================================================
  // Derived data
  // =========================================================

  /* ---------- Local filtering ---------- */
  const filtered = useMemo(() => {
    return foods.data.filter((f) => {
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
  }, [foods.data, search, categoryFilter, availabilityFilter]);

  const findCategoryName = (food) =>
    food.category_name ||
    categories.data.find(
      (c) => c.id === food.category || c.id === food.category_id
    )?.name;

  // =========================================================
  // Render
  // =========================================================
  return (
    <div className="relative">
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
        {/* Filters — search + category + availability */}
        <Reveal>
          <FoodFilters
            search={search}
            onSearch={setSearch}
            categoryFilter={categoryFilter}
            onCategoryFilter={setCategoryFilter}
            availabilityFilter={availabilityFilter}
            onAvailabilityFilter={setAvailabilityFilter}
            categories={categories.data}
          />
        </Reveal>

        {/* Fetch error */}
        <ErrorBanner message={foods.error} className="mt-5" />

        {/* Loading / Empty / List */}
        {foods.loading ? (
          <LoadingState message="Loading foods..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Utensils}
            message={
              foods.data.length === 0
                ? "No foods yet. Add your first food item."
                : "No foods match your filters."
            }
            actionLabel={foods.data.length === 0 ? "Add Food" : undefined}
            onAction={foods.data.length === 0 ? openCreate : undefined}
          />
        ) : (
          <FoodTable
            foods={filtered}
            categories={categories.data}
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
          ADD / EDIT MODAL
      ========================================================= */}
      <Modal
        open={modalOpen}
        title={editing ? "Edit Food" : "Add Food"}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
      >
        <FoodForm
          form={form}
          setForm={setForm}
          categories={categories.data}
          submitting={saving}
          error={formError}
          onSubmit={handleSave}
          onCancel={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          existingImageUrl={editing?.image}
        />
      </Modal>

      {/* =========================================================
          DETAILS MODAL
      ========================================================= */}
      <Modal
        open={Boolean(detailsFood)}
        title="Food Details"
        onClose={() => setDetailsFood(null)}
      >
        {detailsFood && (
          <FoodDetailsContent
            food={detailsFood}
            categoryName={findCategoryName(detailsFood)}
          />
        )}
      </Modal>

      {/* =========================================================
          DELETE CONFIRM DIALOG
      ========================================================= */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Food?"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onClose={() => {
          if (!deleting) {
            setDeleteTarget(null);
            setDeleteError("");
          }
        }}
        loading={deleting}
        error={deleteError}
      />
    </div>
  );
}