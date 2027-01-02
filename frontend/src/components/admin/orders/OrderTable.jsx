// src/components/admin/orders/OrderTable.jsx
import React from "react";
import { Eye, Download, Loader2, Clock, CheckCircle2, ChefHat, Package, XCircle } from "lucide-react";
import OrderTableRow, { STATUS_CONFIG } from "./OrderTableRow";
import OrderStatusSelector from "./OrderStatusSelector";

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

export default function OrderTable({
  orders = [],
  onView,
  onStatusChange,
  onBill,
  updatingId,
  billLoadingId,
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
                  Customer
                </th>
                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#9B8276]">
                  Total
                </th>
                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#9B8276]">
                  Status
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
              {orders.map((order) => (
                <OrderTableRow
                  key={order.id}
                  order={order}
                  onView={onView}
                  onStatusChange={onStatusChange}
                  onBill={onBill}
                  updating={updatingId === order.id}
                  billLoading={billLoadingId === order.id}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-4 md:hidden">
        {orders.map((order) => {
          const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;
          const StatusIcon = status.icon;
          const total = Number(order.total_amount ?? 0);
          const updating = updatingId === order.id;
          const billLoading = billLoadingId === order.id;

          return (
            <div
              key={order.id}
              className="rounded-3xl border border-[#E6D5BC] bg-white p-5 shadow-sm"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#B88625]">
                    Order
                  </p>
                  <h4 className="mt-1 text-base font-bold text-[#2A0808]">
                    #{order.order_number ?? order.id}
                  </h4>
                  <p className="mt-1 text-xs text-[#9B8276]">
                    {formatDate(order.created_at)}
                  </p>
                </div>
                <span
                  className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${status.className}`}
                >
                  <StatusIcon size={13} />
                  {status.label}
                </span>
              </div>

              {/* Customer + Total */}
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F0E6D8] pt-4">
                <div>
                  <p className="text-[11px] text-[#9B8276]">Customer</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#3B0D0C]">
                    {order.customer_name ?? order.customer ?? "—"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-[#9B8276]">Total</p>
                  <p className="mt-0.5 text-lg font-bold text-[#6E1916]">
                    ${total.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Status Selector */}
              <div className="mt-4">
                <p className="mb-1.5 text-[11px] font-semibold text-[#6B4E46]">
                  Change Status
                </p>
                <OrderStatusSelector
                  value={order.status}
                  onChange={(newStatus) => onStatusChange?.(order, newStatus)}
                  disabled={updating}
                />
              </div>

              {/* Actions */}
              <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#F0E6D8] pt-4">
                <button
                  type="button"
                  onClick={() => onBill?.(order)}
                  disabled={billLoading}
                  className="flex items-center gap-1.5 rounded-lg border border-[#E6D5BC] px-3 py-2 text-xs font-semibold text-[#6E1916] transition hover:border-[#B88625] hover:bg-[#FAF3E8] disabled:opacity-50"
                >
                  {billLoading ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Download size={14} />
                  )}
                  Download Bill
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
            </div>
          );
        })}
      </div>
    </>
  );
}