import React from "react";
import { Link } from "react-router-dom";
import { Crown, Mail, Phone } from "lucide-react";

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
   MAIN COMPONENT
========================================================= */
export default function AuthFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#230606] text-[#E2CEB5]">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        {/* Top row: brand + links + social */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-[#FAF3E8]/10 pb-6 md:flex-row">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-3 text-left transition hover:opacity-95"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#E5B84B] bg-[#3A0909] text-[#E5B84B]">
              <Crown className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <span
                className="block text-base font-bold tracking-wide text-[#F3CA63]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                RestoFlow
              </span>
              <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.28em] text-[#EBD7B7]">
                Smart Dining &amp; Kitchen
              </span>
            </div>
          </Link>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-5 text-xs font-medium">
            <Link
              to="/"
              className="text-[#EBD7B7] transition hover:text-[#E5B84B]"
            >
              Home
            </Link>
            <Link
              to="/menu"
              className="text-[#EBD7B7] transition hover:text-[#E5B84B]"
            >
              Menu
            </Link>
            <Link
              to="/login"
              className="text-[#EBD7B7] transition hover:text-[#E5B84B]"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-[#EBD7B7] transition hover:text-[#E5B84B]"
            >
              Register
            </Link>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10"
            >
              <FacebookIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="#"
              aria-label="X (Twitter)"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5B84B]/30 text-[#E5B84B] transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10"
            >
              <XIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom row: contact + copyright */}
        <div className="flex flex-col items-center justify-between gap-3 pt-5 text-xs text-[#B69B84] md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:hello@restoflow.com"
              className="inline-flex items-center gap-1.5 transition hover:text-[#E5B84B]"
            >
              <Mail className="h-3.5 w-3.5 text-[#E5B84B]" />
              hello@restoflow.com
            </a>
            <a
              href="tel:+8801700000000"
              className="inline-flex items-center gap-1.5 transition hover:text-[#E5B84B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#E5B84B]" />
              +880 1700 000 000
            </a>
          </div>

          <p>© {year} RestoFlow. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
