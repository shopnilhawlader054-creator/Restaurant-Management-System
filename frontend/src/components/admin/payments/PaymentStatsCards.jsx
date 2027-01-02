// src/components/admin/payments/PaymentStatsCards.jsx
import React from "react";
import { CreditCard, CheckCircle2, Clock } from "lucide-react";

export default function PaymentStatsCards({ stats }) {
  const cards = [
    {
      label: "Total Payments",
      value: stats.total,
      icon: CreditCard,
      color: "bg-[#F5EAD7] text-[#8B251B]",
    },
    {
      label: "Paid Payments",
      value: stats.paid,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Pending Payments",
      value: stats.pending,
      icon: Clock,
      color: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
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