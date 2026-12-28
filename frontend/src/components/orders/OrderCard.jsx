// src/components/orders/OrderCard.jsx
import React from "react";
import {
  Clock,
  CheckCircle2,
  XCircle,
  Package,
  ChefHat,
  Truck,
  Eye,
  ArrowRight,
  CalendarDays,
} from "lucide-react";
import OrderItemsList from "./OrderItemsList";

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
    label: "Ready for Delivery",
    icon: Package,
    className: "bg-purple-100 text-purple-700",
  },
  DELIVERED: {
    label: "Delivered",
    icon: Truck,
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

export default function OrderCard({
  order,
  onCancel,
  onView,
  isCancelling = false,
}) {
  const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;
  const StatusIcon = status.icon;
  const canCancel = order.status === "PENDING";

  const total = Number(order.total_amount ?? order.total ?? 0);
  const items = order.items ?? [];
  const paymentMethod =
    order.payment?.method ?? order.payment_method ?? "CASH";

  const formatDate = (iso) =>
    iso
      ? new Date(iso).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "";

  const formatTime = (iso) =>
    iso
      ? new Date(iso).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })
      : "";

  return (
    <article className="overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm transition hover:shadow-md">
      {/* Card Header */}
      <div className="flex flex-col gap-4 border-b border-[#F0E6D8] bg-[#FFFCF7] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#B88625]">
            Order ID
          </p>
          <h4 className="mt-2 text-base font-bold text-[#3B0D0C]">
            #{order.order_number ?? order.id}
          </h4>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#9B8276]">
            <CalendarDays size={14} />
            {formatDate(order.created_at)}
            <span className="text-[#D3C2AF]">•</span>
            <Clock size={14} />
            {formatTime(order.created_at)}
          </div>
        </div>

        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold ${status.className}`}
        >
          <StatusIcon size={15} />
          {status.label}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#9B8276]">
              Ordered Items
            </p>
            <OrderItemsList items={items} />
          </div>

          <div className="flex items-center justify-between gap-5 border-t border-[#F0E6D8] pt-5 lg:min-w-[180px] lg:flex-col lg:items-end lg:border-0 lg:pt-0">
            <div>
              <p className="text-xs text-[#9B8276]">Total Amount</p>
              <p
                className="mt-1 text-2xl font-bold text-[#6E1916]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                ${total.toFixed(2)}
              </p>
            </div>
            <p className="text-[11px] text-[#9B8276]">
              Item:{items.length}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E6D8] pt-5">
          <div>
            <p className="text-[11px] text-[#9B8276]">Payment Method</p>
            <p className="mt-1 text-xs font-semibold text-[#3B0D0C]">
              {PAYMENT_LABELS[paymentMethod] ?? paymentMethod}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {canCancel && (
              <button
                onClick={() => onCancel?.(order)}
                disabled={isCancelling}
                className="rounded-xl border border-red-200 px-4 py-3 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
              >
                {isCancelling ? "Cancelling..." : "Cancel Order"}
              </button>
            )}

            <button
              onClick={() => onView?.(order)}
              className="flex items-center gap-2 rounded-xl bg-[#6E1916] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#4E1210]"
            >
              <Eye size={16} />
              View Details
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}