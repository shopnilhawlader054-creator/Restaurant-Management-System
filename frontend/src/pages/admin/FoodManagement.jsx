import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Utensils, Search, AlertCircle, Loader2, X } from "lucide-react";
import { api } from "../../services/api";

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
  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const fetchAll = async () => {
    setLoading(true);
    setError("");
    try {
      const [foodsRes, catsRes] = await Promise.all([
        api.get("/api/foods/"),
        api.get("/api/categories/"),
      ]);
      setFoods(foodsRes.data?.results || foodsRes.data || []);
      setCategories(catsRes.data?.results || catsRes.data || []);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load foods.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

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

  const handleSave = async (e) => {
    e.preventDefault();
    const { name, price, category } = form;
    if (!name.trim() || !price || !category) {
      setFormError("Name, price, and category are required.");
      return;
    }
    if (Number(price) <= 0) {
      setFormError("Price must be greater than 0.");
      return;
    }
    setSaving(true);
    setFormError("");

    const fd = new FormData();
    fd.append("name", name.trim());
    fd.append("description", form.description.trim());
    fd.append("price", String(price));
    fd.append("category", String(category));
    fd.append("is_available", form.is_available ? "true" : "false");
    if (form.image) fd.append("image", form.image);

    try {
      if (editing) {
        await api.patch(`/api/foods/${editing.id}/`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("/api/foods/", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      setModalOpen(false);
      fetchAll();
    } catch (err) {
      const data = err?.response?.data;
      const firstKey = data && Object.keys(data)[0];
      const msg = data?.[firstKey]?.[0] || data?.detail || "Save failed.";
      setFormError(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (food) => {
    setDeletingId(food.id);
    setDeleteError("");
    try {
      await api.delete(`/api/foods/${food.id}/`);
      fetchAll();
    } catch (err) {
      setDeleteError(err?.response?.data?.detail || "Delete failed.");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = foods.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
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
            Foods
          </h1>
          <p className="mt-1 text-sm text-[#6B4E46]">
            Manage menu items, prices, and availability.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#561412] px-5 py-2.5 text-sm font-bold text-[#FAF3E8] shadow transition hover:bg-[#3B0D0C]"
        >
          <Plus className="h-4 w-4" />
          Add Food
        </button>
      </div>

      {/* Search */}
      <div className="relative mt-6 max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search foods..."
          className="w-full rounded-xl border border-[#DFCBB0] bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
        />
      </div>

      {error && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
          <AlertCircle className="h-4 w-4 shrink-0" /> {error}
        </div>
      )}
      {deleteError && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
          <AlertCircle className="h-4 w-4 shrink-0" /> {deleteError}
        </div>
      )}

      {loading ? (
        <div className="mt-12 flex items-center justify-center text-[#6B4E46]">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading foods...
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-[#E6D5BC] bg-white/60 p-10 text-center">
          <Utensils className="mx-auto h-10 w-10 text-[#E5B84B]" />
          <p className="mt-3 text-sm text-[#6B4E46]">No foods found.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((food) => (
            <div
              key={food.id}
              className="group overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="h-40 overflow-hidden bg-[#FAF3E8]">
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
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-[#2A0808]">{food.name}</h3>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      food.is_available
                        ? "bg-[#7DD3A8]/15 text-[#7DD3A8]"
                        : "bg-[#B3261E]/15 text-[#FCA5A5]"
                    }`}
                  >
                    {food.is_available ? "Available" : "Unavailable"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#6B4E46]">
                  {food.category_name || categories.find((c) => c.id === food.category)?.name || "—"}
                </p>
                <p className="mt-3 text-lg font-extrabold text-[#561412]">
                  ${Number(food.price).toFixed(2)}
                </p>
                <div className="mt-4 flex items-center justify-end gap-1.5">
                  <button
                    onClick={() => openEdit(food)}
                    className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#FAF3E8] hover:text-[#561412]"
                    aria-label="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(food)}
                    disabled={deletingId === food.id}
                    className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#F7E8D0] hover:text-[#B3261E] disabled:opacity-50"
                    aria-label="Delete"
                  >
                    {deletingId === food.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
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
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#6B4E46] hover:bg-[#FAF3E8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="text-xs font-bold text-[#2B0707]">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#2B0707]">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={2}
                  className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#2B0707]">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#2B0707]">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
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

              <div>
                <label className="text-xs font-bold text-[#2B0707]">Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setForm({ ...form, image: e.target.files?.[0] || null })}
                  className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none file:mr-3 file:rounded-full file:border-0 file:bg-[#561412] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-[#FAF3E8]"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#3B1614]">
                <input
                  type="checkbox"
                  checked={form.is_available}
                  onChange={(e) => setForm({ ...form, is_available: e.target.checked })}
                  className="h-4 w-4 rounded accent-[#4A0D0C]"
                />
                Available for ordering
              </label>

              {formError && (
                <p className="flex items-center gap-1 text-[11px] font-medium text-[#B3261E]">
                  <AlertCircle className="h-3 w-3" /> {formError}
                </p>
              )}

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
