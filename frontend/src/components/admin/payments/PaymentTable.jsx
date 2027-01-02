// src/components/admin/payments/PaymentTable.jsx
import React from "react";
import { Clock, CheckCircle2 } from "lucide-react";
import PaymentTableRow, {
  PAYMENT_STATUS_CONFIG,
  PAYMENT_METHOD_LABELS,
  ORDER_STATUS_CONFIG,
} from "./PaymentTableRow";
import PaymentStatusSelector from "./PaymentStatusSelector";

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

export default function PaymentTable({
  payments = [],
  onStatusChange,
  updatingId,
}) {
  return (
    <>
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E6D5BC] bg-[#FFFCF7] text-left">
                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#9B8276]">
                  Order
                </th>
                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#9B8276]">
                  Order Status
                </th>
                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#9B8276]">
                  Method
                </th>
                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#9B8276]">
                  Amount
                </th>
                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#9B8276]">
                  Payment Status
                </th>
                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#9B8276]">
                  Date
                </th>
                <th className="px-5 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-[#9B8276]">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <PaymentTableRow
                  key={payment.id}
                  payment={payment}
                  onStatusChange={onStatusChange}
                  updating={updatingId === payment.id}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-4 md:hidden">
        {payments.map((payment) => {
          const status =
            PAYMENT_STATUS_CONFIG[payment.status] ||
            PAYMENT_STATUS_CONFIG.PENDING;
          const StatusIcon = status.icon;
          const orderStatus =
            ORDER_STATUS_CONFIG[payment.order_status] || null;
          const updating = updatingId === payment.id;

          return (
            <div
              key={payment.id}
              className="rounded-3xl border border-[#E6D5BC] bg-white p-5 shadow-sm"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#B88625]">
                    Order
                  </p>
                  <h4 className="mt-1 text-base font-bold text-[#2A0808]">
                    #{payment.order_number ?? "—"}
                  </h4>
                  <p className="mt-1 text-xs text-[#9B8276]">
                    {formatDate(payment.created_at)}
                  </p>
                </div>
                <span
                  className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${status.className}`}
                >
                  <StatusIcon size={13} />
                  {status.label}
                </span>
              </div>

              {/* Details */}
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#F0E6D8] pt-4">
                <div>
                  <p className="text-[11px] text-[#9B8276]">Order Status</p>
                  {orderStatus ? (
                    <span
                      className={`mt-1 inline-flex w-fit rounded-full px-2.5 py-1 text-[10px] font-bold ${orderStatus.className}`}
                    >
                      {orderStatus.label}
                    </span>
                  ) : (
                    <p className="mt-1 text-sm text-[#9B8276]">—</p>
                  )}
                </div>
                <div>
                  <p className="text-[11px] text-[#9B8276]">Method</p>
                  <p className="mt-1 text-sm font-semibold text-[#3B0D0C]">
                    {PAYMENT_METHOD_LABELS[payment.method] ?? payment.method}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#9B8276]">Amount</p>
                  <p className="mt-1 text-lg font-bold text-[#6E1916]">
                    ${Number(payment.amount ?? 0).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Status Selector */}
              <div className="mt-4 border-t border-[#F0E6D8] pt-4">
                <p className="mb-1.5 text-[11px] font-semibold text-[#6B4E46]">
                  Update Payment Status
                </p>
                <PaymentStatusSelector
                  value={payment.status}
                  onChange={(newStatus) => onStatusChange?.(payment, newStatus)}
                  disabled={updating}
                />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}