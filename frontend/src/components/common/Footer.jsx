import React from "react";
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
  ArrowRight,
} from "lucide-react";

/* =========================================================
   Brand Social Icons (inlined — lucide removed them)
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
   MAIN COMPONENT
========================================================= */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#230606] text-[#E2CEB5]">
      {/* =========================================================
          TOP SECTION — 4 columns
      ========================================================= */}
      <div className="border-b border-[#FAF3E8]/10">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* ---------- Col 1: Brand + Description ---------- */}
            <div className="lg:col-span-4">
              <Link to="/" className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#E5B84B] bg-[#3A0909] text-[#E5B84B]">
                  <Crown className="h-5 w-5" />
                </div>
                <div className="leading-tight">
                  <span
                    className="block text-xl font-bold tracking-wide text-[#F3CA63]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    RestoFlow
                  </span>
                  <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.28em] text-[#EBD7B7]">
                    Smart Dining &amp; Kitchen
                  </span>
                </div>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#EBD7B7]">
                Authentic Mughlai flavours, slow-cooked with royal spices and
                delivered fresh to your table. Experience the timeless taste of
                our culinary heritage.
              </p>

              {/* Social icons */}
              <div className="mt-6 flex items-center gap-3">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="X (Twitter)"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10"
                >
                  <XIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* ---------- Col 2: Quick Links ---------- */}
            <div className="lg:col-span-2">
              <h3
                className="text-sm font-bold uppercase tracking-wider text-[#E5B84B]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Quick Links
              </h3>
              <ul className="mt-5 space-y-3">
                {QUICK_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1.5 text-sm text-[#EBD7B7] transition hover:text-[#E5B84B]"
                    >
                      <span className="h-[1px] w-0 bg-[#E5B84B] transition-all duration-200 group-hover:w-3" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ---------- Col 3: Categories ---------- */}
            <div className="lg:col-span-3">
              <h3
                className="text-sm font-bold uppercase tracking-wider text-[#E5B84B]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Categories
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
                {CATEGORY_LINKS.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <li key={cat.label}>
                      <Link
                        to={`/menu?category=${encodeURIComponent(cat.label.toLowerCase())}`}
                        className="group inline-flex items-center gap-2 text-sm text-[#EBD7B7] transition hover:text-[#E5B84B]"
                      >
                        <Icon className="h-3.5 w-3.5 text-[#E5B84B]/70 transition group-hover:text-[#E5B84B]" />
                        {cat.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* ---------- Col 4: Contact ---------- */}
            <div className="lg:col-span-3">
              <h3
                className="text-sm font-bold uppercase tracking-wider text-[#E5B84B]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Get in Touch
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-[#EBD7B7]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B84B]" />
                  <span>
                    123 Royal Street, <br />
                    Dhaka 1207, Bangladesh
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B84B]" />
                  <a
                    href="tel:+8801700000000"
                    className="transition hover:text-[#E5B84B]"
                  >
                    +880 1700 000 000
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B84B]" />
                  <a
                    href="mailto:hello@restoflow.com"
                    className="transition hover:text-[#E5B84B]"
                  >
                    hello@restoflow.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B84B]" />
                  <span>
                    Open Daily: <br />
                    11:00 AM – 11:00 PM
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          BOTTOM BAR — Copyright + Links
      ========================================================= */}
      <div className="mx-auto max-w-7xl px-6 py-5 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
          <p className="text-xs text-[#B69B84]">
            © {year} RestoFlow. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#B69B84]">
            <button className="transition hover:text-[#E5B84B]">
              Terms &amp; Conditions
            </button>
            <button className="transition hover:text-[#E5B84B]">
              Privacy Policy
            </button>
            <button className="transition hover:text-[#E5B84B]">
              Refund Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}