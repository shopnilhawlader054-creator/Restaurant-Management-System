// src/components/admin/tables/TableCard.jsx
import React from "react";
import {
  Pencil,
  Trash2,
  Loader2,
  Users,
  CheckCircle2,
  Clock,
  UserCheck,
} from "lucide-react";
import TableStatusSelector from "./TableStatusSelector";

const STATUS_CONFIG = {
  AVAILABLE: {
    label: "Available",
    icon: CheckCircle2,
    badge: "bg-emerald-100 text-emerald-700",
    ring: "border-emerald-200",
  },
  RESERVED: {
    label: "Reserved",
    icon: Clock,
    badge: "bg-amber-100 text-amber-700",
    ring: "border-amber-200",
  },
  OCCUPIED: {
    label: "Occupied",
    icon: UserCheck,
    badge: "bg-red-100 text-red-700",
    ring: "border-red-200",
  },
};

export default function TableCard({
  table,
  onEdit,
  onDelete,
  onStatusChange,
  updating = false,
  deleting = false,
}) {
  const status = STATUS_CONFIG[table.status] || STATUS_CONFIG.AVAILABLE;
  const StatusIcon = status.icon;

  return (
    <div
      className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:shadow-md ${status.ring}`}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#B88625]">
              Table
            </p>
            <h3
              className="mt-1 text-2xl font-bold text-[#2A0808]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              #{table.table_number}
            </h3>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ${status.badge}`}
          >
            <StatusIcon size={13} />
            {status.label}
          </span>
        </div>

        {/* Capacity */}
        <div className="mt-4 flex items-center gap-2 text-sm text-[#6B4E46]">
          <Users size={16} className="text-[#B88625]" />
          <span>
            <span className="font-bold text-[#2A0808]">{table.capacity}</span>{" "}
            seats
          </span>
        </div>

        {/* Status selector */}
        <div className="mt-4">
          <p className="mb-1.5 text-[11px] font-semibold text-[#6B4E46]">
            Change Status
          </p>
          <TableStatusSelector
            value={table.status}
            onChange={(newStatus) => onStatusChange?.(table, newStatus)}
            disabled={updating}
          />
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center justify-end gap-2 border-t border-[#F0E6D8] pt-4">
          <button
            type="button"
            onClick={() => onEdit?.(table)}
            disabled={updating || deleting}
            className="flex items-center gap-1.5 rounded-lg border border-[#E6D5BC] px-3 py-2 text-xs font-semibold text-[#6E1916] transition hover:border-[#B88625] hover:bg-[#FAF3E8] disabled:opacity-50"
          >
            <Pencil size={14} />
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete?.(table)}
            disabled={deleting}
            className="flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
          >
            {deleting ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Trash2 size={14} />
            )}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}