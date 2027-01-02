// src/components/admin/orders/OrderDetailsContent.jsx
import React from "react";
import {
  Download,
  Loader2,
  Clock,
  CheckCircle2,
  ChefHat,
  Package,
  XCircle,
  Wallet,
  CalendarDays,
} from "lucide-react";

import OrderDetailsItems from "../../orders/OrderDetailsItems";
import OrderStatusSelector from "./OrderStatusSelector";

const STATUS_CONFIG = {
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

const PAYMENT_LABELS = {
  CASH: "Cash",
  CARD: "Card",
  MOBILE_BANKING: "Mobile Banking",
};

const PAYMENT_STATUS_LABELS = {
  PENDING: "Pending",
  COMPLETED: "Completed",
  FAILED: "Failed",
};

const formatDateTime = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }) +
    " • " +
    d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  );
};

export default function OrderDetailsContent({
  order,
  onStatusChange,
  onBill,
  updating = false,
  billLoading = false,
}) {
  const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;
  const StatusIcon = status.icon;
  const total = Number(order.total_amount ?? 0);
  const paymentMethod = order.payment?.method ?? order.payment_method ?? "CASH";
  const paymentStatus = order.payment?.status ?? order.payment_status ?? "PENDING";

  return (
    <div className="mt-4 space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#B88625]">
            Order ID
          </p>
          <h3
            className="mt-1 text-2xl font-bold text-[#2A0808]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            #{order.order_number ?? order.id}
          </h3>
          <div className="mt-2 flex items-center gap-2 text-xs text-[#9B8276]">
            <CalendarDays size={14} />
            {formatDateTime(order.created_at)}
          </div>
        </div>

        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${status.className}`}
        >
          <StatusIcon size={14} />
          {status.label}
        </span>
      </div>

      {/* Items */}
      <OrderDetailsItems items={order.items ?? []} />

      {/* Payment */}
      <div className="rounded-2xl border border-[#E6D5BC] bg-white p-4">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#B88625]">
          Payment Information
        </p>
        <div className="flex items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2 text-[#3B0D0C]">
            <Wallet size={16} className="text-[#B88625]" />
            <span>{PAYMENT_LABELS[paymentMethod] ?? paymentMethod}</span>
          </div>
          <span className="text-xs text-[#9B8276]">
            {PAYMENT_STATUS_LABELS[paymentStatus] ?? paymentStatus}
          </span>
        </div>
      </div>

      {/* Total */}
      <div className="flex items-center justify-between rounded-2xl bg-[#4E1210] p-4 text-[#FAF3E8]">
        <span className="text-sm font-semibold">Total Amount</span>
        <span
          className="text-2xl font-extrabold text-[#E5B84B]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          ${total.toFixed(2)}
        </span>
      </div>

      {/* Status Selector */}
      <div>
        <p className="mb-2 text-[11px] font-semibold text-[#6B4E46]">
          Update Status
        </p>
        <OrderStatusSelector
          value={order.status}
          onChange={(newStatus) => onStatusChange?.(order, newStatus)}
          disabled={updating}
        />
      </div>

      {/* Download Bill */}
      <button
        type="button"
        onClick={() => onBill?.(order)}
        disabled={billLoading}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E6D5BC] bg-white px-5 py-3 text-sm font-bold text-[#6E1916] transition hover:bg-[#FAF3E8] disabled:opacity-50"
      >
        {billLoading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Download size={16} />
        )}
        Download Bill
      </button>
    </div>
  );
}