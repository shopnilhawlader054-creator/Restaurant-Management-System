import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Flame, Search, AlertCircle, Loader2, X } from "lucide-react";
import { api } from "../../services/api";

export default function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null); // null = create, object = edit
  const [formName, setFormName] = useState("");
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  // Delete state
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const fetchCategories = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/categories/");
      const data = res.data?.results || res.data || [];
      setCategories(data);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setFormName("");
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setFormName(cat.name);
    setFormError("");
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const name = formName.trim();
    if (!name) {
      setFormError("Category name is required.");
      return;
    }
    setSaving(true);
    setFormError("");
    try {
      if (editing) {
        await api.patch(`/api/categories/${editing.id}/`, { name });
      } else {
        await api.post("/api/categories/", { name });
      }
      setModalOpen(false);
      fetchCategories();
    } catch (err) {
      const data = err?.response?.data;
      const msg = data?.name?.[0] || data?.detail || "Save failed.";
      setFormError(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat) => {
    setDeletingId(cat.id);
    setDeleteError("");
    try {
      await api.delete(`/api/categories/${cat.id}/`);
      fetchCategories();
    } catch (err) {
      const data = err?.response?.data;
      setDeleteError(data?.detail || "Cannot delete this category. It may contain foods.");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1
            className="text-3xl font-bold text-[#2A0808]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Categories
          </h1>
          <p className="mt-1 text-sm text-[#6B4E46]">
            Manage food categories for your menu.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#561412] px-5 py-2.5 text-sm font-bold text-[#FAF3E8] shadow transition hover:bg-[#3B0D0C]"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {/* Search */}
      <div className="relative mt-6 max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search categories..."
          className="w-full rounded-xl border border-[#DFCBB0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#2B0707] outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}
      {deleteError && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {deleteError}
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="mt-12 flex items-center justify-center text-[#6B4E46]">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Loading categories...
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-[#E6D5BC] bg-white/60 p-10 text-center">
          <Flame className="mx-auto h-10 w-10 text-[#E5B84B]" />
          <p className="mt-3 text-sm text-[#6B4E46]">No categories found.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cat) => (
            <div
              key={cat.id}
              className="group flex items-center justify-between rounded-2xl border border-[#E6D5BC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#E5B84B] hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5B84B]/15 text-[#E5B84B]">
                  <Flame className="h-5 w-5" />
                </div>
                <span className="font-semibold text-[#2A0808]">{cat.name}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openEdit(cat)}
                  className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#FAF3E8] hover:text-[#561412]"
                  aria-label="Edit"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(cat)}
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
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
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
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#6B4E46] hover:bg-[#FAF3E8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="text-xs font-bold text-[#2B0707]">
                  Category Name
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Biryani"
                  autoFocus
                  className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
                />
                {formError && (
                  <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[#B3261E]">
                    <AlertCircle className="h-3 w-3" />
                    {formError}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-[#DFCBB0] px-4 py-2 text-xs font-semibold text-[#6B4E46] hover:bg-[#FAF3E8]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#561412] px-4 py-2 text-xs font-bold text-[#FAF3E8] hover:bg-[#3B0D0C] disabled:opacity-50"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {editing ? "Save Changes" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}