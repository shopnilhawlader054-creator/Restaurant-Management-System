// src/components/orders/OrderStatusTimeline.jsx
import React from "react";
import { Check, X } from "lucide-react";

const STEPS = ["PENDING", "CONFIRMED", "PREPARING", "READY", "DELIVERED"];

const STEP_LABELS = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PREPARING: "Preparing",
  READY: "Ready",
  DELIVERED: "Delivered",
};

export default function OrderStatusTimeline({ status }) {
  if (status === "CANCELLED") {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
          <X size={20} />
        </div>
        <div>
          <p className="text-sm font-bold text-red-700">Order Cancelled</p>
          <p className="mt-0.5 text-xs text-red-600">
            This order has been cancelled.
          </p>
        </div>
      </div>
    );
  }

  const currentIndex = STEPS.indexOf(status);

  return (
    <div className="rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-sm">
      <p className="mb-6 text-xs font-bold uppercase tracking-wider text-[#B88625]">
        Order Progress
      </p>

      <div className="flex items-center">
        {STEPS.map((step, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition ${
                    isCompleted
                      ? "bg-[#6E1916] text-white"
                      : "bg-[#F5EAD7] text-[#9B8276]"
                  } ${isCurrent ? "ring-4 ring-[#E5B84B]/30" : ""}`}
                >
                  {isCompleted ? <Check size={16} /> : index + 1}
                </div>
                <span
                  className={`whitespace-nowrap text-[10px] font-semibold ${
                    isCompleted ? "text-[#3B0D0C]" : "text-[#9B8276]"
                  }`}
                >
                  {STEP_LABELS[step]}
                </span>
              </div>

              {index < STEPS.length - 1 && (
                <div
                  className={`mx-1 h-[2px] flex-1 ${
                    index < currentIndex ? "bg-[#6E1916]" : "bg-[#E6D5BC]"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}