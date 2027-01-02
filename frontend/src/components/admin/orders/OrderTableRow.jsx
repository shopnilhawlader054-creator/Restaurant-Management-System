// src/components/admin/orders/OrderTableRow.jsx
import React from "react";
import {
  Eye,
  Download,
  Loader2,
  Clock,
  CheckCircle2,
  ChefHat,
  Package,
  XCircle,
} from "lucide-react";
import OrderStatusSelector from "./OrderStatusSelector";

export const STATUS_CONFIG = {
  PENDING: {
    label: "Pending",
    icon: Clock,
    className: "bg-amber-100 text-amber-700",
  },
  CONFIRMED: {
    label: "Confirmed",
    icon: CheckCircle2,
    className: "bg-blue-100 text-blue-700",
  },
  PREPARING: {
    label: "Preparing",
    icon: ChefHat,
    className: "bg-orange-100 text-orange-700",
  },
  READY: {
    label: "Ready",
    icon: Package,
    className: "bg-purple-100 text-purple-700",
  },
  COMPLETED: {
    label: "Completed",
    icon: CheckCircle2,
    className: "bg-emerald-100 text-emerald-700",
  },
  CANCELLED: {
    label: "Cancelled",
    icon: XCircle,
    className: "bg-red-100 text-red-700",
  },
};

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

export default function OrderTableRow({
  order,
  onView,
  onStatusChange,
  onBill,
  updating = false,
  billLoading = false,
}) {
  const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;
  const StatusIcon = status.icon;
  const total = Number(order.total_amount ?? 0);

  return (
    <tr className="border-b border-[#F0E6D8] transition hover:bg-[#FFFCF7]">
      {/* Order Number */}
      <td className="px-5 py-4">
        <span className="text-sm font-bold text-[#2A0808]">
          #{order.order_number ?? order.id}
        </span>
      </td>

      {/* Customer */}
      <td className="px-5 py-4 text-sm text-[#6B4E46]">
        {order.customer_name ?? order.customer ?? "—"}
      </td>

      {/* Total */}
      <td className="px-5 py-4">
        <span className="text-sm font-bold text-[#6E1916]">
          ${total.toFixed(2)}
        </span>
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <div className="flex flex-col gap-2">
          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${status.className}`}
          >
            <StatusIcon size={13} />
            {status.label}
          </span>
          <OrderStatusSelector
            value={order.status}
            onChange={(newStatus) => onStatusChange?.(order, newStatus)}
            disabled={updating}
            className="!text-[11px] !py-1.5"
          />
        </div>
      </td>

      {/* Date */}
      <td className="px-5 py-4 text-xs text-[#9B8276]">
        {formatDate(order.created_at)}
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onBill?.(order)}
            disabled={billLoading}
            title="Download Bill"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6D5BC] text-[#6E1916] transition hover:border-[#B88625] hover:bg-[#FAF3E8] disabled:opacity-50"
          >
            {billLoading ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Download size={15} />
            )}
          </button>

          <button
            type="button"
            onClick={() => onView?.(order)}
            className="flex items-center gap-1.5 rounded-lg bg-[#6E1916] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#4E1210]"
          >
            <Eye size={14} />
            View
          </button>
        </div>
      </td>
    </tr>
  );
}