import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  Crown,
  Flame,
  Plus,
  Pencil,
  Trash2,
  Search,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";

import { categoryService } from "../../services/categoryService";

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
   SUB-COMPONENT: CategoryEmptyState
========================================================= */
function CategoryEmptyState({ onAdd }) {
  return (
    <div className="mt-12 rounded-3xl border border-dashed border-[#E6D5BC] bg-white/60 p-10 text-center">
      <Flame className="mx-auto h-10 w-10 text-[#E5B84B]" />
      <p className="mt-3 text-sm text-[#6B4E46]">
        No categories yet. Create your first category to organize your menu.
      </p>
      <button
        onClick={onAdd}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#561412] px-5 py-2.5 text-sm font-bold text-[#FAF3E8] transition hover:bg-[#3B0D0C]"
      >
        <Plus className="h-4 w-4" />
        Add Category
      </button>
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: CategoryTable
========================================================= */
function CategoryTable({ categories, onEdit, onDelete, deletingId }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((cat, index) => (
        <Reveal key={cat.id} delay={index * 50} duration={300}>
          <div className="group flex items-center justify-between rounded-2xl border border-[#E6D5BC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#E5B84B] hover:shadow-md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5B84B]/15 text-[#E5B84B]">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <span className="font-semibold text-[#2A0808]">
                  {cat.name}
                </span>
                {cat.food_count != null && (
                  <p className="text-[11px] text-[#6B4E46]">
                    {cat.food_count} food{cat.food_count === 1 ? "" : "s"}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onEdit(cat)}
                className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#FAF3E8] hover:text-[#561412]"
                aria-label="Edit"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => onDelete(cat)}
                disabled={deletingId === cat.id}
                className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#F7E8D0] hover:text-[#B3261E] disabled:opacity-50"
                aria-label="Delete"
              >
                {deletingId === cat.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: CategoryForm
========================================================= */
function CategoryForm({ initialName = "", submitting, error, onSubmit, onCancel }) {
  const [name, setName] = useState(initialName);
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    setName(initialName);
    setLocalError("");
  }, [initialName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setLocalError("Category name is required.");
      return;
    }
    setLocalError("");
    onSubmit({ name: trimmed });
  };

  const shownError = localError || error;

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
      <div>
        <label className="text-xs font-bold text-[#2B0707]">
          Category Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (localError) setLocalError("");
          }}
          placeholder="e.g. Biryani"
          autoFocus
          disabled={submitting}
          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
            shownError
              ? "border-[#B3261E] focus:border-[#B3261E] focus:ring-[#B3261E]/25"
              : "border-[#DFCBB0] focus:border-[#561412] focus:ring-[#E5B84B]/30"
          }`}
        />
        {shownError && (
          <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[#B3261E]">
            <AlertCircle className="h-3 w-3" /> {shownError}
          </p>
        )}
      </div>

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
   SUB-COMPONENT: CategoryModal
========================================================= */
function CategoryModal({ open, editing, onClose, onSubmit, submitting, error }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-3xl border border-[#E6D5BC] bg-[#FCF5E8] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3
            className="text-xl font-bold text-[#2A0808]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {editing ? "Edit Category" : "Add Category"}
          </h3>
          <button
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg p-1.5 text-[#6B4E46] hover:bg-[#FAF3E8] disabled:opacity-50"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <CategoryForm
          initialName={editing?.name || ""}
          submitting={submitting}
          error={error}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: CategoryDeleteDialog
========================================================= */
function CategoryDeleteDialog({ open, category, onClose, onConfirm, deleting, error }) {
  if (!open) return null;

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
              Delete Category?
            </h3>
            <p className="mt-1 text-sm text-[#6B4E46]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#2A0808]">
                "{category?.name}"
              </span>
              ? This action cannot be undone.
            </p>
            <p className="mt-2 rounded-lg bg-[#F7E8D0] px-3 py-2 text-[11px] text-[#6E1916]">
              Note: You cannot delete a category that still contains foods.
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
   MAIN COMPONENT: CategoryManagement
========================================================= */
export default function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Add/Edit modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  // Delete dialog
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await categoryService.getAll();
      setCategories(res.data?.results || res.data || []);
    } catch (err) {
      const data = err?.response?.data;
      setError(
        data?.detail ||
          err?.message ||
          "Failed to load categories. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  /* ---------- Open modal ---------- */
  const openCreate = () => {
    setEditing(null);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setFormError("");
    setModalOpen(true);
  };

  /* ---------- Save (create/update) ---------- */
  const handleSave = async ({ name }) => {
    setSaving(true);
    setFormError("");
    try {
      if (editing) {
        // Try PATCH first (only name); fall back to PUT if needed
        await categoryService.patch(editing.id, { name });
      } else {
        await categoryService.create({ name });
      }
      setModalOpen(false);
      setEditing(null);
      fetchCategories();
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

  /* ---------- Delete (open dialog) ---------- */
  const openDelete = (cat) => {
    setDeleteTarget(cat);
    setDeleteError("");
  };

  /* ---------- Delete confirm ---------- */
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeletingId(deleteTarget.id);
    setDeleteError("");
    try {
      await categoryService.delete(deleteTarget.id);
      setDeleteTarget(null);
      fetchCategories();
    } catch (err) {
      const data = err?.response?.data;
      // Backend returns 400 { detail: "..." } when foods exist
      setDeleteError(
        data?.detail ||
          "Cannot delete this category. It may contain foods."
      );
    } finally {
      setDeleting(false);
      setDeletingId(null);
    }
  };

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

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
        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        {loading ? (
          <div className="mt-12 flex items-center justify-center text-[#6B4E46]">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading
            categories...
          </div>
        ) : filtered.length === 0 ? (
          <CategoryEmptyState onAdd={openCreate} />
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
      <CategoryModal
        open={modalOpen}
        editing={editing}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSave}
        submitting={saving}
        error={formError}
      />

      <CategoryDeleteDialog
        open={Boolean(deleteTarget)}
        category={deleteTarget}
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