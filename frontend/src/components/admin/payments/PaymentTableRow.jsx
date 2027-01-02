// src/components/admin/payments/PaymentTableRow.jsx
import React from "react";
import { Clock, CheckCircle2, XCircle } from "lucide-react";
import PaymentStatusSelector from "./PaymentStatusSelector";

export const PAYMENT_STATUS_CONFIG = {
  PENDING: {
    label: "Pending",
    icon: Clock,
    className: "bg-amber-100 text-amber-700",
  },
  PAID: {
    label: "Paid",
    icon: CheckCircle2,
    className: "bg-emerald-100 text-emerald-700",
  },
};

export const PAYMENT_METHOD_LABELS = {
  CASH: "Cash",
  CARD: "Card",
  MOBILE_BANKING: "Mobile Banking",
};

export const ORDER_STATUS_CONFIG = {
  PENDING: { label: "Pending", className: "bg-amber-100 text-amber-700" },
  CONFIRMED: { label: "Confirmed", className: "bg-blue-100 text-blue-700" },
  PREPARING: { label: "Preparing", className: "bg-orange-100 text-orange-700" },
  READY: { label: "Ready", className: "bg-purple-100 text-purple-700" },
  COMPLETED: { label: "Completed", className: "bg-emerald-100 text-emerald-700" },
  CANCELLED: { label: "Cancelled", className: "bg-red-100 text-red-700" },
};

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

export default function PaymentTableRow({
  payment,
  onStatusChange,
  updating = false,
}) {
  const status =
    PAYMENT_STATUS_CONFIG[payment.status] || PAYMENT_STATUS_CONFIG.PENDING;
  const StatusIcon = status.icon;
  const orderStatus =
    ORDER_STATUS_CONFIG[payment.order_status] || null;

  return (
    <tr className="border-b border-[#F0E6D8] transition hover:bg-[#FFFCF7]">
      {/* Order Number */}
      <td className="px-5 py-4">
        <span className="text-sm font-bold text-[#2A0808]">
          #{payment.order_number ?? "—"}
        </span>
      </td>

      {/* Order Status */}
      <td className="px-5 py-4">
        {orderStatus ? (
          <span
            className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[10px] font-bold ${orderStatus.className}`}
          >
            {orderStatus.label}
          </span>
        ) : (
          <span className="text-xs text-[#9B8276]">—</span>
        )}
      </td>

      {/* Method */}
      <td className="px-5 py-4 text-sm text-[#3B0D0C]">
        {PAYMENT_METHOD_LABELS[payment.method] ?? payment.method}
      </td>

      {/* Amount */}
      <td className="px-5 py-4">
        <span className="text-sm font-bold text-[#6E1916]">
          ${Number(payment.amount ?? 0).toFixed(2)}
        </span>
      </td>

      {/* Payment Status (badge) */}
      <td className="px-5 py-4">
        <span
          className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${status.className}`}
        >
          <StatusIcon size={13} />
          {status.label}
        </span>
      </td>

      {/* Created Date */}
      <td className="px-5 py-4 text-xs text-[#9B8276]">
        {formatDate(payment.created_at)}
      </td>

      {/* Action */}
      <td className="px-5 py-4">
        <div className="flex justify-end">
          <PaymentStatusSelector
            value={payment.status}
            onChange={(newStatus) => onStatusChange?.(payment, newStatus)}
            disabled={updating}
            className="!text-[11px] !py-1.5"
          />
        </div>
      </td>
    </tr>
  );
}