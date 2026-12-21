// src/pages/admin/CategoryManagement.jsx
// Main page — state + API + layout

import React, { useState } from "react";
import { Flame, Plus, Search, AlertCircle } from "lucide-react";

// common
import Reveal from "../../components/common/Reveal";
import LoadingState from "../../components/common/LoadingState";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import EmptyState from "../../components/common/EmptyState";
import ErrorBanner from "../../components/common/ErrorBanner";

// category-specific
import CategoryTable from "../../components/category/CategoryTable";
import CategoryForm from "../../components/category/CategoryForm";

// auth + api
import { useAuth } from "../../context/AuthContext";
import { categoryOperation } from "../../Helpers/categoryes";

export default function CategoryManagement() {
  // =========================================================
  // useAuth — categories state + helpers
  // =========================================================
  // categories = { data: [], loading: true, error: "" }
  const { categories, fetchCategories, removeCategoryFromState } = useAuth();

  // =========================================================
  // Local UI state
  // =========================================================
  const [search, setSearch] = useState("");

  // Add/Edit modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null); // null = create, object = edit
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  // Delete dialog
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // =========================================================
  // Handlers
  // =========================================================

  /* ---------- Open Add modal ---------- */
  const openCreate = () => {
    setEditing(null);
    setFormError("");
    setModalOpen(true);
  };

  /* ---------- Open Edit modal ---------- */
  const openEdit = (cat) => {
    setEditing(cat);
    setFormError("");
    setModalOpen(true);
  };

  /* ---------- Save (create/update) via categoryOperation ---------- */
  const handleSave = async ({ name }) => {
    setSaving(true);
    setFormError("");
    try {
      if (editing) {
        await categoryOperation({
          action: "update",
          id: editing.id,
          data: { name },
        });
      } else {
        await categoryOperation({
          action: "create",
          data: { name },
        });
      }
      setModalOpen(false);
      setEditing(null);
      fetchCategories();
    } catch (err) {
      setFormError(err?.message || "Save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  /* ---------- Open delete dialog ---------- */
  const openDelete = (cat) => {
    setDeleteTarget(cat);
    setDeleteError("");
  };

  /* ---------- Delete confirm via categoryOperation ---------- */
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeletingId(deleteTarget.id);
    setDeleteError("");
    try {
      await categoryOperation({
        action: "delete",
        id: deleteTarget.id,
      });
      removeCategoryFromState(deleteTarget.id);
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
  const filtered = categories.data.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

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
              <Flame className="h-3.5 w-3.5" />
              MENU CATEGORIES
            </span>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1
                  className="text-3xl font-bold leading-tight text-[#FAF3E8] sm:text-4xl lg:text-5xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Manage <span className="text-[#E5B84B]">Categories</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E2CEB5]">
                  Add, edit, or remove food categories for your menu.
                </p>
              </div>
              <button
                onClick={openCreate}
                className="inline-flex items-center gap-2 rounded-full bg-[#E5B84B] px-5 py-2.5 text-sm font-bold text-[#2A0808] shadow-xl transition hover:bg-[#f2ca63]"
              >
                <Plus className="h-4 w-4" />
                Add Category
              </button>
            </div>
          </Reveal>
        </div>

        <div className="relative h-6 w-full bg-[#FAF3E8]">
          <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#FAF3E8] bg-[#561412] text-[#E5B84B]">
            <Flame className="h-4 w-4" />
          </div>
        </div>
      </header>

      {/* =========================================================
          CONTENT
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Search */}
        <Reveal>
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories..."
              className="w-full rounded-xl border border-[#DFCBB0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#2B0707] outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
            />
          </div>
        </Reveal>

        {/* Fetch error */}
        <ErrorBanner message={categories.error} className="mt-5" />

        {/* Loading / Empty / List */}
        {categories.loading ? (
          <LoadingState message="Loading categories..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Flame}
            message="No categories yet. Create your first category to organize your menu."
            actionLabel="Add Category"
            onAction={openCreate}
          />
        ) : (
          <CategoryTable
            categories={filtered}
            onEdit={openEdit}
            onDelete={openDelete}
            deletingId={deletingId}
          />
        )}
      </section>

      {/* =========================================================
          ADD / EDIT MODAL
      ========================================================= */}
      <Modal
        open={modalOpen}
        title={editing ? "Edit Category" : "Add Category"}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
      >
        <CategoryForm
          initialName={editing?.name || ""}
          submitting={saving}
          error={formError}
          onSubmit={handleSave}
          onCancel={() => {
            setModalOpen(false);
            setEditing(null);
          }}
        />
      </Modal>

      {/* =========================================================
          DELETE CONFIRM DIALOG
      ========================================================= */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Category?"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        note="Note: You cannot delete a category that still contains foods."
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