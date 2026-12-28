// src/components/checkout/PaymentMethodSelector.jsx
import React from "react";
import { Banknote, CreditCard, Wallet, CheckCircle } from "lucide-react";

const PAYMENT_METHODS = [
  {
    value: "CASH",
    label: "Cash",
    description: "Pay in cash at the restaurant.",
    icon: Banknote,
  },
  {
    value: "CARD",
    label: "Card",
    description: "Pay with credit or debit card.",
    icon: CreditCard,
  },
  {
    value: "MOBILE_BANKING",
    label: "Mobile Banking",
    description: "bKash / Nagad",
    icon: Wallet,
  },
];

export default function PaymentMethodSelector({ paymentMethod, onChange }) {
  return (
    <section className="rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-7 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8EEDB] text-[#8B251B]">
          <Wallet size={23} />
        </div>
        <div>
          <h3
            className="text-2xl font-bold text-[#230606]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Payment Method
          </h3>
          <p className="mt-1 text-xs text-[#9B8276]">
            Choose how you want to pay.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {PAYMENT_METHODS.map((method) => {
          const Icon = method.icon;
          const isActive = paymentMethod === method.value;

          return (
            <label
              key={method.value}
              className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                isActive
                  ? "border-[#B88625] bg-[#FFFBF2]"
                  : "border-[#E6D5BC] hover:border-[#D4A843]"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.value}
                checked={isActive}
                onChange={(e) => onChange(e.target.value)}
                className="h-4 w-4 accent-[#8B251B]"
              />

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EEDB] text-[#8B251B]">
                <Icon size={22} />
              </div>

              <div className="flex-1">
                <h4 className="text-sm font-bold text-[#230606]">
                  {method.label}
                </h4>
                <p className="mt-1 text-xs text-[#9B8276]">
                  {method.description}
                </p>
              </div>

              {isActive && (
                <CheckCircle size={20} className="text-[#B88625]" />
              )}
            </label>
          );
        })}
      </div>
    </section>
  );
}