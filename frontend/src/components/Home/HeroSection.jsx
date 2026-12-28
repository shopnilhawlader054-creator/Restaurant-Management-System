// src/components/home/HeroSection.jsx
import React from "react";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import Reveal from "../common/Reveal";

export default function HeroSection({ user, onNavigate }) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-[#230606] via-[#3B0D0C] to-[#561412] text-[#FAF3E8]">
      <div className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full border border-[#E5B84B]/20" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-[440px] w-[440px] rounded-full border border-[#E5B84B]/15" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-24 pt-10 lg:grid-cols-12 lg:px-10 lg:pb-28 lg:pt-14">
        {/* Left Typography */}
        <div className="lg:col-span-6">
          <Reveal immediate y={12} duration={700} delay={60}>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#4A1110]/70 px-3.5 py-1 text-xs font-medium tracking-wider text-[#E5B84B]">
              <Sparkles className="h-3.5 w-3.5" />
              ROYAL CULINARY HERITAGE
            </span>
          </Reveal>

          <Reveal immediate y={18} duration={850} delay={160}>
            <h1
              className="text-4xl font-bold leading-[1.12] tracking-tight text-[#FAF3E8] sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Authentic <br />
              Mughlai <br />
              Flavours <br />
              <span className="text-[#E5B84B]">Start Here.</span>
            </h1>
          </Reveal>

          <Reveal immediate y={16} duration={800} delay={280}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#E2CEB5]">
              From rich aromatic biryanis to royal slow-cooked curries, experience
              the timeless taste of Mughlai cuisine delivered fresh to your table.
            </p>
          </Reveal>

          <Reveal immediate y={14} duration={750} delay={400}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate("/menu")}
                className="inline-flex items-center gap-2 rounded-full bg-[#E5B84B] px-7 py-3.5 text-sm font-bold text-[#2A0808] shadow-xl transition duration-300 hover:-translate-y-0.5 hover:bg-[#f2ca63]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {!user && (
                <button
                  type="button"
                  onClick={() => onNavigate("/register")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/50 px-6 py-3.5 text-sm font-semibold text-[#FAF3E8] transition duration-300 hover:-translate-y-0.5 hover:bg-[#4A1110]"
                >
                  Create Account
                </button>
              )}
            </div>
          </Reveal>
        </div>

        {/* Right Feast Visual */}
        <div className="relative lg:col-span-6">
          <Reveal immediate y={20} duration={950} delay={220}>
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-full border-4 border-[#E5B84B]/40 p-3 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
              <div className="h-full w-full overflow-hidden rounded-full">
                <img
                  src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85"
                  alt="Royal Mughlai Biryani Feast"
                  className="h-full w-full rounded-full object-cover transition duration-700 ease-out"
                />
              </div>
            </div>
          </Reveal>

          <Reveal immediate y={14} duration={750} delay={520}>
            <div className="absolute -bottom-3 left-6 rounded-2xl border border-[#E5B84B]/40 bg-[#2C0908]/95 px-4 py-3 shadow-xl backdrop-blur-sm sm:left-12">
              <div className="flex items-center gap-1 text-[#E5B84B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#E5B84B]" />
                ))}
              </div>
              <p className="mt-1 text-xs font-semibold text-[#FAF3E8]">
                4.9/5 Rated by 1,200+ Diners
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative h-6 w-full bg-[#FAF3E8]" />
    </header>
  );
}