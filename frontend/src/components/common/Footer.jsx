// src/components/common/Footer.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Crown,
  MapPin,
  Phone,
  Mail,
  Clock,
  Utensils,
  Flame,
  Soup,
  Croissant,
  IceCream,
  GlassWater,
  ChevronDown,
} from "lucide-react";

/* =========================================================
   Brand Social Icons (inlined)
========================================================= */
const FacebookIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const XIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/* =========================================================
   Data
========================================================= */
const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "My Orders", to: "/orders" },
  { label: "Cart", to: "/cart" },
];

const CATEGORY_LINKS = [
  { label: "Biryani", icon: Flame },
  { label: "Kebabs", icon: Utensils },
  { label: "Curries", icon: Soup },
  { label: "Breads", icon: Croissant },
  { label: "Desserts", icon: IceCream },
  { label: "Drinks", icon: GlassWater },
];

/* =========================================================
   Collapsible Section (mobile)
========================================================= */
function CollapsibleSection({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#FAF3E8]/10 py-3 sm:border-0 sm:py-0">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex w-full items-center justify-between text-left sm:pointer-events-none"
      >
        <h3
          className="text-xs font-bold uppercase tracking-wider text-[#E5B84B] sm:text-sm"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h3>
        <ChevronDown
          className={`h-4 w-4 text-[#E5B84B] transition-transform sm:hidden ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all sm:!block ${
          open ? "mt-3 max-h-[500px] opacity-100" : "max-h-0 opacity-0 sm:mt-4 sm:opacity-100"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#230606] text-[#E2CEB5]">
      <div className="mx-auto max-w-7xl px-5 pt-8 pb-4 sm:px-6 sm:pt-10 lg:px-10 lg:pt-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Col 1: Brand — সবসময় দৃশ্যমান */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#E5B84B] bg-[#3A0909] text-[#E5B84B] sm:h-11 sm:w-11">
                <Crown className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <span
                  className="block text-lg font-bold tracking-wide text-[#F3CA63] sm:text-xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  RestoFlow
                </span>
                <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.22em] text-[#EBD7B7] sm:text-[10px] sm:tracking-[0.28em]">
                  Smart Dining &amp; Kitchen
                </span>
              </div>
            </Link>

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#EBD7B7] sm:mt-4 sm:text-sm">
              Authentic Mughlai flavours, slow-cooked with royal spices and
              delivered fresh to your table.
            </p>

            {/* Social icons */}
            <div className="mt-4 flex items-center gap-2.5 sm:mt-5 sm:gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10 sm:h-9 sm:w-9"
              >
                <FacebookIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10 sm:h-9 sm:w-9"
              >
                <InstagramIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10 sm:h-9 sm:w-9"
              >
                <XIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links — মোবাইলে collapsible */}
          <div className="lg:col-span-2">
            <CollapsibleSection title="Quick Links">
              <ul className="space-y-2">
                {QUICK_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1.5 text-xs text-[#EBD7B7] transition hover:text-[#E5B84B] sm:text-sm"
                    >
                      <span className="h-[1px] w-0 bg-[#E5B84B] transition-all duration-200 group-hover:w-3" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </CollapsibleSection>
          </div>

          {/* Col 3: Categories — মোবাইলে collapsible */}
          <div className="lg:col-span-3">
            <CollapsibleSection title="Categories">
              <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
                {CATEGORY_LINKS.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <li key={cat.label}>
                      <Link
                        to={`/menu?category=${encodeURIComponent(cat.label.toLowerCase())}`}
                        className="group inline-flex items-center gap-2 text-xs text-[#EBD7B7] transition hover:text-[#E5B84B] sm:text-sm"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[#E5B84B]/70 transition group-hover:text-[#E5B84B]" />
                        {cat.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </CollapsibleSection>
          </div>

          {/* Col 4: Contact — মোবাইলে collapsible */}
          <div className="lg:col-span-3">
            <CollapsibleSection title="Get in Touch">
              <ul className="space-y-2.5 text-xs text-[#EBD7B7] sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B84B] sm:h-4 sm:w-4" />
                  <span>
                    123 Royal Street, <br />
                    Dhaka 1207, Bangladesh
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B84B] sm:h-4 sm:w-4" />
                  <a
                    href="tel:+8801700000000"
                    className="break-all transition hover:text-[#E5B84B]"
                  >
                    +880 1700 000 000
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B84B] sm:h-4 sm:w-4" />
                  <a
                    href="mailto:hello@restoflow.com"
                    className="break-all transition hover:text-[#E5B84B]"
                  >
                    hello@restoflow.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B84B] sm:h-4 sm:w-4" />
                  <span>
                    Open Daily: <br />
                    11:00 AM – 11:00 PM
                  </span>
                </li>
              </ul>
            </CollapsibleSection>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-[#FAF3E8]/10">
        <div className="mx-auto max-w-7xl px-5 py-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row sm:gap-3">
            <p className="text-center text-[11px] text-[#B69B84] sm:text-xs">
              © {year} RestoFlow. All Rights Reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-[#B69B84] sm:gap-x-5 sm:text-xs">
              <button className="transition hover:text-[#E5B84B]">
                Terms
              </button>
              <button className="transition hover:text-[#E5B84B]">
                Privacy
              </button>
              <button className="transition hover:text-[#E5B84B]">
                Refund
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}