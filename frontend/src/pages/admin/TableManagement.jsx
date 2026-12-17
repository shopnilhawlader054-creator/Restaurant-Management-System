import React, { useEffect, useState, useRef, useCallback, useMemo } from "react";
import {
  Crown,
  Table2,
  Plus,
  Pencil,
  Trash2,
  AlertCircle,
  Loader2,
  X,
  Eye,
  CheckCircle2,
  Clock,
  Users,
} from "lucide-react";

import { tableService } from "../../services/table";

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
   CONSTANTS
========================================================= */
const STATUS_OPTIONS = ["AVAILABLE", "RESERVED", "OCCUPIED"];

const statusStyles = {
  AVAILABLE: "bg-[#7DD3A8]/15 text-[#7DD3A8] border-[#7DD3A8]/40",
  RESERVED: "bg-[#E5B84B]/15 text-[#E5B84B] border-[#E5B84B]/40",
  OCCUPIED: "bg-[#B3261E]/15 text-[#FCA5A5] border-[#B3261E]/40",
};

const statusIcons = {
  AVAILABLE: CheckCircle2,
  RESERVED: Clock,
  OCCUPIED: Users,
};

/* =========================================================
   SUB-COMPONENT: TableStats
========================================================= */
function TableStats({ tables }) {
  const counts = useMemo(() => {
    const c = { AVAILABLE: 0, RESERVED: 0, OCCUPIED: 0, total: 0 };
    tables.forEach((t) => {
      if (c[t.status] !== undefined) c[t.status] += 1;
      c.total += 1;
    });
    return c;
  }, [tables]);

  const stats = [
    {
      label: "Available",
      value: counts.AVAILABLE,
      icon: CheckCircle2,
      color: "text-[#7DD3A8]",
      bg: "bg-[#7DD3A8]/15",
    },
    {
      label: "Reserved",
      value: counts.RESERVED,
      icon: Clock,
      color: "text-[#E5B84B]",
      bg: "bg-[#E5B84B]/15",
    },
    {
      label: "Occupied",
      value: counts.OCCUPIED,
      icon: Users,
      color: "text-[#B3261E]",
      bg: "bg-[#B3261E]/15",
    },
    {
      label: "Total Tables",
      value: counts.total,
      icon: Table2,
      color: "text-[#561412]",
      bg: "bg-[#561412]/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Reveal key={stat.label} delay={index * 60} duration={400}>
            <div className="group rounded-3xl border border-[#E6D5BC] bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E5B84B] hover:shadow-xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B4E46]">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-[#2A0808]">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${stat.bg} ${stat.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: TableStatusSelect
========================================================= */
function TableStatusSelect({ currentStatus, onSelect, updating }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {STATUS_OPTIONS.filter((s) => s !== currentStatus).map((s) => {
        const Icon = statusIcons[s];
        return (
          <button
            key={s}
            type="button"
            onClick={() => onSelect(s)}
            disabled={updating}
            className="inline-flex items-center gap-1 rounded-full border border-[#DFCBB0] px-2.5 py-1 text-[10px] font-semibold text-[#6B4E46] transition hover:border-[#E5B84B] hover:text-[#561412] disabled:opacity-50"
          >
            {updating ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Icon className="h-3 w-3" />
            )}
            {s}
          </button>
        );
      })}
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: TableCard
========================================================= */
function TableCard({ table, onEdit, onDelete, onView, onStatusChange, deleting, updatingStatus }) {
  const Icon = statusIcons[table.status] || Table2;
  return (
    <div className="rounded-2xl border border-[#E6D5BC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5B84B]/15 text-[#E5B84B]">
            <Table2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-[#2A0808]">
              Table {table.table_number}
            </h3>
            <p className="text-xs text-[#6B4E46]">
              Capacity: {table.capacity} seats
            </p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase ${
            statusStyles[table.status] || "bg-gray-100 text-gray-700 border-gray-200"
          }`}
        >
          <Icon className="h-3 w-3" />
          {table.status}
        </span>
      </div>

      {/* Status change quick buttons */}
      <div className="mt-4">
        <TableStatusSelect
          currentStatus={table.status}
          onSelect={(s) => onStatusChange(table, s)}
          updating={updatingStatus === table.id}
        />
      </div>

      {/* Actions */}
      <div className="mt-4 flex items-center justify-between border-t border-[#E6D5BC]/60 pt-3">
        <button
          onClick={() => onView(table)}
          className="inline-flex items-center gap-1 rounded-lg bg-[#FAF3E8] px-2.5 py-1.5 text-xs font-semibold text-[#561412] transition hover:bg-[#E5B84B]/20"
        >
          <Eye className="h-3.5 w-3.5" />
          Details
        </button>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onEdit(table)}
            className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#FAF3E8] hover:text-[#561412]"
            aria-label="Edit"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(table)}
            disabled={deleting === table.id}
            className="rounded-lg p-2 text-[#6B4E46] transition hover:bg-[#F7E8D0] hover:text-[#B3261E] disabled:opacity-50"
            aria-label="Delete"
          >
            {deleting === table.id ? (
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
   SUB-COMPONENT: TableGrid
========================================================= */
function TableGrid({ tables, onEdit, onDelete, onView, onStatusChange, deletingId, updatingStatusId }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tables.map((t, index) => (
        <Reveal key={t.id} delay={index * 50} duration={300}>
          <TableCard
            table={t}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
            onStatusChange={onStatusChange}
            deleting={deletingId}
            updatingStatus={updatingStatusId}
          />
        </Reveal>
      ))}
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: TableForm
========================================================= */
function TableForm({ form, setForm, submitting, error, onSubmit, onCancel }) {
  const [localError, setLocalError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.table_number?.trim() || Number(form.capacity) < 1) {
      setLocalError("Table number and capacity (>= 1) are required.");
      return;
    }
    setLocalError("");
    onSubmit();
  };

  const shownError = localError || error;

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
      <div>
        <label className="text-xs font-bold text-[#2B0707]">Table Number</label>
        <input
          type="text"
          value={form.table_number}
          onChange={(e) => {
            setForm({ ...form, table_number: e.target.value });
            if (localError) setLocalError("");
          }}
          disabled={submitting}
          placeholder="e.g. T-01"
          autoFocus
          className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30 disabled:opacity-60"
        />
      </div>

      <div>
        <label className="text-xs font-bold text-[#2B0707]">Capacity</label>
        <input
          type="number"
          min="1"
          value={form.capacity}
          onChange={(e) => {
            setForm({ ...form, capacity: e.target.value });
            if (localError) setLocalError("");
          }}
          disabled={submitting}
          className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30 disabled:opacity-60"
        />
      </div>

      <div>
        <label className="text-xs font-bold text-[#2B0707]">Status</label>
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          disabled={submitting}
          className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30 disabled:opacity-60"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {shownError && (
        <p className="flex items-center gap-1 text-[11px] font-medium text-[#B3261E]">
          <AlertCircle className="h-3 w-3" /> {shownError}
        </p>
      )}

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
   SUB-COMPONENT: TableDetailsModal
========================================================= */
function TableDetailsModal({ table, onClose }) {
  if (!table) return null;
  const Icon = statusIcons[table.status] || Table2;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-3xl border border-[#E6D5BC] bg-[#FCF5E8] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3
            className="text-xl font-bold text-[#2A0808]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Table Details
          </h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#6B4E46] hover:bg-[#FAF3E8]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Icon header */}
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5B84B]/15 text-[#E5B84B]">
            <Table2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-bold text-[#2A0808]">
              Table {table.table_number}
            </p>
            <p className="text-xs text-[#6B4E46]">Restaurant table</p>
          </div>
        </div>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-[#6B4E46]">Table Number</dt>
            <dd className="font-semibold text-[#2A0808]">
              {table.table_number}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6B4E46]">Capacity</dt>
            <dd className="font-semibold text-[#2A0808]">
              {table.capacity} seats
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6B4E46]">Status</dt>
            <dd
              className={`inline-flex items-center gap-1 font-semibold ${
                table.status === "AVAILABLE"
                  ? "text-[#7DD3A8]"
                  : table.status === "RESERVED"
                  ? "text-[#E5B84B]"
                  : "text-[#B3261E]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {table.status}
            </dd>
          </div>
          {table.id && (
            <div className="flex justify-between">
              <dt className="text-[#6B4E46]">ID</dt>
              <dd className="font-mono text-xs text-[#6B4E46]">#{table.id}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}

/* =========================================================
   SUB-COMPONENT: TableDeleteDialog
========================================================= */
function TableDeleteDialog({ table, onClose, onConfirm, deleting, error }) {
  if (!table) return null;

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
              Delete Table?
            </h3>
            <p className="mt-1 text-sm text-[#6B4E46]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#2A0808]">
                Table {table.table_number}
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
   MAIN COMPONENT: TableManagement
========================================================= */
const EMPTY_FORM = { table_number: "", capacity: 2, status: "AVAILABLE" };

export default function TableManagement() {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
  const [updatingStatusId, setUpdatingStatusId] = useState(null);

  // Details modal
  const [detailsTable, setDetailsTable] = useState(null);

  /* ---------- Fetch ---------- */
  const fetchTables = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await tableService.getAll();
      setTables(res.data?.results || res.data || []);
    } catch (err) {
      const data = err?.response?.data;
      setError(
        data?.detail ||
          err?.message ||
          "Failed to load tables. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTables();
  }, [fetchTables]);

  /* ---------- Open modal ---------- */
  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (t) => {
    setEditing(t);
    setForm({
      table_number: t.table_number,
      capacity: t.capacity,
      status: t.status,
    });
    setFormError("");
    setModalOpen(true);
  };

  /* ---------- Save ---------- */
  const handleSave = async () => {
    setSaving(true);
    setFormError("");
    try {
      const payload = {
        table_number: form.table_number.trim(),
        capacity: Number(form.capacity),
        status: form.status,
      };
      if (editing) {
        await tableService.update(editing.id, payload);
      } else {
        await tableService.create(payload);
      }
      setModalOpen(false);
      setEditing(null);
      fetchTables();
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

  /* ---------- Quick status update ---------- */
  const handleStatusChange = async (table, status) => {
    setUpdatingStatusId(table.id);
    try {
      await tableService.updateStatus(table.id, { status });
      // Optimistic update
      setTables((prev) =>
        prev.map((t) => (t.id === table.id ? { ...t, status } : t))
      );
    } catch (err) {
      setError(
        err?.response?.data?.detail || "Failed to update table status."
      );
    } finally {
      setUpdatingStatusId(null);
    }
  };

  /* ---------- Delete ---------- */
  const openDelete = (t) => {
    setDeleteTarget(t);
    setDeleteError("");
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeletingId(deleteTarget.id);
    setDeleteError("");
    try {
      await tableService.delete(deleteTarget.id);
      setDeleteTarget(null);
      fetchTables();
    } catch (err) {
      setDeleteError(
        err?.response?.data?.detail || "Delete failed. Please try again."
      );
    } finally {
      setDeleting(false);
      setDeletingId(null);
    }
  };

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
              <Table2 className="h-3.5 w-3.5" />
              RESTAURANT TABLES
            </span>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1
                  className="text-3xl font-bold leading-tight text-[#FAF3E8] sm:text-4xl lg:text-5xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Manage <span className="text-[#E5B84B]">Tables</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E2CEB5]">
                  Add tables, set capacity, and change their status.
                </p>
              </div>
              <button
                onClick={openCreate}
                className="inline-flex items-center gap-2 rounded-full bg-[#E5B84B] px-5 py-2.5 text-sm font-bold text-[#2A0808] shadow-xl transition hover:bg-[#f2ca63]"
              >
                <Plus className="h-4 w-4" />
                Add Table
              </button>
            </div>
          </Reveal>
        </div>

        <div className="relative h-6 w-full bg-[#FAF3E8]">
          <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#FAF3E8] bg-[#561412] text-[#E5B84B]">
            <Table2 className="h-4 w-4" />
          </div>
        </div>
      </header>

      {/* =========================================================
          CONTENT
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Stats */}
        {!loading && tables.length > 0 && (
          <div className="mb-8">
            <TableStats tables={tables} />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        {loading ? (
          <div className="mt-12 flex items-center justify-center text-[#6B4E46]">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading tables...
          </div>
        ) : tables.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#E6D5BC] bg-white/60 p-10 text-center">
            <Table2 className="mx-auto h-10 w-10 text-[#E5B84B]" />
            <p className="mt-3 text-sm text-[#6B4E46]">
              No tables added yet. Add your first table to get started.
            </p>
            <button
              onClick={openCreate}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#561412] px-5 py-2.5 text-sm font-bold text-[#FAF3E8] transition hover:bg-[#3B0D0C]"
            >
              <Plus className="h-4 w-4" />
              Add Table
            </button>
          </div>
        ) : (
          <TableGrid
            tables={tables}
            onEdit={openEdit}
            onDelete={openDelete}
            onView={setDetailsTable}
            onStatusChange={handleStatusChange}
            deletingId={deletingId}
            updatingStatusId={updatingStatusId}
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
          <div className="w-full max-w-md rounded-3xl border border-[#E6D5BC] bg-[#FCF5E8] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3
                className="text-xl font-bold text-[#2A0808]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {editing ? "Edit Table" : "Add Table"}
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

            <TableForm
              form={form}
              setForm={setForm}
              submitting={saving}
              error={formError}
              onSubmit={handleSave}
              onCancel={() => {
                setModalOpen(false);
                setEditing(null);
              }}
            />
          </div>
        </div>
      )}

      <TableDetailsModal
        table={detailsTable}
        onClose={() => setDetailsTable(null)}
      />

      <TableDeleteDialog
        table={deleteTarget}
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