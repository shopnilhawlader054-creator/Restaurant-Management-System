// src/pages/admin/TableManagement.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Plus, Utensils, LayoutGrid } from "lucide-react";

import Reveal from "../../components/common/Reveal";
import Modal from "../../components/common/Modal";
import LoadingState from "../../components/common/LoadingState";
import ErrorBanner from "../../components/common/ErrorBanner";
import EmptyState from "../../components/common/EmptyState";

import TableGrid from "../../components/admin/tables/TableGrid";
import TableForm from "../../components/admin/tables/TableForm";

import { getAllTables, tableOperation } from "../../Helpers/tableOparation";

const STATUS_FILTERS = [
  { value: "ALL", label: "All" },
  { value: "AVAILABLE", label: "Available" },
  { value: "RESERVED", label: "Reserved" },
  { value: "OCCUPIED", label: "Occupied" },
];

export default function TableManagement() {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  const [filter, setFilter] = useState("ALL");

  // Modals
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingTable, setEditingTable] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deletingTable, setDeletingTable] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [updatingId, setUpdatingId] = useState(null);

  // =========================================================
  // Fetch
  // =========================================================
  const fetchTables = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllTables();
      const list = Array.isArray(data) ? data : data?.results ?? [];
      setTables(list);
    } catch (err) {
      setError(err.message || "Failed to load tables.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);

  // =========================================================
  // Derived
  // =========================================================
  const stats = useMemo(
    () => ({
      total: tables.length,
      available: tables.filter((t) => t.status === "AVAILABLE").length,
      reserved: tables.filter((t) => t.status === "RESERVED").length,
      occupied: tables.filter((t) => t.status === "OCCUPIED").length,
    }),
    [tables]
  );

  const filteredTables = useMemo(() => {
    if (filter === "ALL") return tables;
    return tables.filter((t) => t.status === filter);
  }, [tables, filter]);

  // =========================================================
  // Handlers
  // =========================================================
  const openAddModal = () => {
    setEditingTable(null);
    setActionError("");
    setFormModalOpen(true);
  };

  const openEditModal = (table) => {
    setEditingTable(table);
    setActionError("");
    setFormModalOpen(true);
  };

  const closeFormModal = () => {
    if (isSubmitting) return;
    setFormModalOpen(false);
    setEditingTable(null);
  };

  const handleFormSubmit = async (data) => {
    setIsSubmitting(true);
    setActionError("");
    try {
      if (editingTable) {
        await tableOperation({
          action: "update",
          id: editingTable.id,
          data,
        });
      } else {
        await tableOperation({ action: "create", data });
      }
      await fetchTables();
      closeFormModal();
    } catch (err) {
      setActionError(err.message || "Failed to save table.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (table, newStatus) => {
    if (newStatus === table.status) return;
    setUpdatingId(table.id);
    setActionError("");
    try {
      await tableOperation({
        action: "updateStatus",
        id: table.id,
        data: { status: newStatus },
      });
      await fetchTables();
    } catch (err) {
      setActionError(err.message || "Failed to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const openDeleteModal = (table) => {
    setDeletingTable(table);
    setActionError("");
  };

  const closeDeleteModal = () => {
    if (deletingId) return;
    setDeletingTable(null);
  };

  const handleDelete = async () => {
    if (!deletingTable) return;
    setDeletingId(deletingTable.id);
    setActionError("");
    try {
      await tableOperation({
        action: "delete",
        id: deletingTable.id,
      });
      await fetchTables();
      setDeletingTable(null);
    } catch (err) {
      setActionError(err.message || "Failed to delete table.");
    } finally {
      setDeletingId(null);
    }
  };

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
              <LayoutGrid className="h-3.5 w-3.5" />
              TABLES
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
                  Add, edit, or remove restaurant tables with their capacity
                  and current status.
                </p>
              </div>
              <button
                onClick={openAddModal}
                className="inline-flex items-center gap-2 rounded-full bg-[#E5B84B] px-5 py-2.5 text-sm font-bold text-[#2A0808] shadow-xl transition hover:bg-[#f2ca63]"
              >
                <Plus className="h-4 w-4" />
                Add New Table
              </button>
            </div>
          </Reveal>
        </div>

        <div className="relative h-6 w-full bg-[#FAF3E8]">
          <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#FAF3E8] bg-[#561412] text-[#E5B84B]">
            <LayoutGrid className="h-4 w-4" />
          </div>
        </div>
      </header>

      {/* =========================================================
          CONTENT
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Statistics */}
        <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Total Tables",
              value: stats.total,
              icon: LayoutGrid,
              color: "bg-[#F5EAD7] text-[#8B251B]",
            },
            {
              label: "Available",
              value: stats.available,
              icon: Utensils,
              color: "bg-emerald-50 text-emerald-700",
            },
            {
              label: "Reserved",
              value: stats.reserved,
              icon: Utensils,
              color: "bg-amber-50 text-amber-700",
            },
            {
              label: "Occupied",
              value: stats.occupied,
              icon: Utensils,
              color: "bg-red-50 text-red-700",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#E6D5BC] bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#9B8276]">
                      {stat.label}
                    </p>
                    <h3
                      className="mt-3 text-3xl font-bold text-[#230606]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {stat.value}
                    </h3>
                  </div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color}`}
                  >
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Filter Tabs */}
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  filter === f.value
                    ? "bg-[#6E1916] text-white shadow-md"
                    : "bg-white text-[#6B4E46] hover:bg-[#F5EAD7]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Errors */}
        {actionError && (
          <ErrorBanner message={actionError} className="mb-5" />
        )}

        {/* Content */}
        {loading ? (
          <LoadingState message="Loading tables..." />
        ) : error ? (
          <ErrorBanner message={error} />
        ) : filteredTables.length === 0 ? (
          <EmptyState
            icon={Utensils}
            message={
              filter === "ALL"
                ? "No tables available yet. Add a new table to get started."
                : `No tables with status "${filter.toLowerCase()}".`
            }
            actionLabel={filter === "ALL" ? "Add New Table" : undefined}
            onAction={filter === "ALL" ? openAddModal : undefined}
          />
        ) : (
          <TableGrid
            tables={filteredTables}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            onStatusChange={handleStatusChange}
            updatingId={updatingId}
            deletingId={deletingId}
          />
        )}
      </section>

      {/* Add / Edit Modal */}
      <Modal
        open={formModalOpen}
        title={editingTable ? "Edit Table" : "Add New Table"}
        onClose={closeFormModal}
      >
        <TableForm
          initialData={editingTable}
          onSubmit={handleFormSubmit}
          onCancel={closeFormModal}
          isSubmitting={isSubmitting}
          mode={editingTable ? "edit" : "add"}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={!!deletingTable}
        title="Delete Table"
        onClose={closeDeleteModal}
      >
        <div className="mt-4 space-y-4">
          <p className="text-sm leading-7 text-[#6B4E46]">
            Are you sure you want to delete{" "}
            <span className="font-bold text-[#2A0808]">
              Table #{deletingTable?.table_number}
            </span>
            ? This action cannot be undone.
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeDeleteModal}
              disabled={!!deletingId}
              className="rounded-xl border border-[#E6D5BC] bg-white px-5 py-2.5 text-sm font-semibold text-[#6E1916] transition hover:bg-[#FAF3E8] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={!!deletingId}
              className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              {deletingId ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}