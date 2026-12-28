// src/components/home/ReviewsSection.jsx
import React from "react";
import { Star, Quote } from "lucide-react";
import Reveal from "../common/Reveal";

export default function ReviewsSection() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      <Reveal duration={400} className="text-center">
        <div className="inline-flex items-center gap-3">
          <span className="h-[1px] w-10 bg-[#D4A843]" />
          <span className="text-[#D4A843]">✦</span>
          <h2
            className="text-3xl font-bold text-[#2A0808] sm:text-4xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Customer Reviews
          </h2>
          <span className="text-[#D4A843]">✦</span>
          <span className="h-[1px] w-10 bg-[#D4A843]" />
        </div>
        <p className="mt-2 text-sm text-[#6B4E46]">
          What our guests say about their Mughlai dining experience.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Reveal duration={450} delay={0}>
          <div className="h-48 overflow-hidden rounded-3xl shadow-md">
            <img
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
              alt="Guest biryani dish"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal duration={450} delay={100} className="h-full">
          <div className="flex h-full flex-col justify-between rounded-3xl bg-[#4E1210] p-6 text-[#FAF3E8] shadow-md">
            <Quote className="h-7 w-7 text-[#E5B84B]" />
            <p className="my-3 text-sm font-medium leading-relaxed">
              &ldquo;Authentic flavours and rich taste. A true Mughlai
              experience!&rdquo;
            </p>
            <div className="flex items-center gap-1 text-[#E5B84B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E5B84B]" />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal duration={450} delay={200} className="h-full">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E6D5BC] bg-white p-6 text-[#2A0808] shadow-md">
            <Quote className="h-7 w-7 text-[#E5B84B]" />
            <p className="my-3 text-sm font-medium leading-relaxed">
              &ldquo;The kebabs were perfectly cooked and full of smoky
              flavour.&rdquo;
            </p>
            <div className="flex items-center gap-1 text-[#E5B84B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E5B84B]" />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal duration={450} delay={0} className="h-full">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E6D5BC] bg-white p-6 text-[#2A0808] shadow-md">
            <Quote className="h-7 w-7 text-[#E5B84B]" />
            <p className="my-3 text-sm font-medium leading-relaxed">
              &ldquo;Great food, smooth online ordering, and super fast
              service!&rdquo;
            </p>
            <div className="flex items-center gap-1 text-[#E5B84B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E5B84B]" />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal duration={450} delay={100}>
          <div className="h-48 overflow-hidden rounded-3xl shadow-md">
            <img
              src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80"
              alt="Royal curry bowl"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal duration={450} delay={200} className="h-full">
          <div className="flex h-full flex-col justify-between rounded-3xl bg-[#4E1210] p-6 text-[#FAF3E8] shadow-md">
            <Quote className="h-7 w-7 text-[#E5B84B]" />
            <p className="my-3 text-sm font-medium leading-relaxed">
              &ldquo;Loved the biryani! A must-visit for Mughlai food
              lovers.&rdquo;
            </p>
            <div className="flex items-center gap-1 text-[#E5B84B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E5B84B]" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}