// src/components/admin/orders/OrderStatsCards.jsx
import React from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function OrderStatsCards({ stats }) {
  const cards = [
    {
      label: "Total Orders",
      value: stats.total,
      icon: ClipboardList,
      color: "bg-[#F5EAD7] text-[#8B251B]",
    },
    {
      label: "Pending Orders",
      value: stats.pending,
      icon: Clock,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Completed Orders",
      value: stats.completed,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Cancelled Orders",
      value: stats.cancelled,
      icon: XCircle,
      color: "bg-red-50 text-red-700",
    },
  ];

  return (
    <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((stat) => {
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
  );
}