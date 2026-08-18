"use client";

import React from "react";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { STUDIO_CONFIG, STUDIO_STATS } from "@/data/studio";

export const Hero: React.FC = () => {
  const handleScrollToPortfolio = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("portfolio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}`;


  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-stone-950"
    >
      {/* Background Hero Photography Image with Subtle Scale & Dark Editorial Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=90"
          alt="Lens and Light Studio Hero Wedding Photography"
          className="w-full h-full object-cover object-center animate-hero-zoom filter brightness-[0.45] contrast-[1.1] scale-105"
        />
        {/* Editorial Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-stone-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-stone-950/40 to-stone-950/90" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center pt-12">
        {/* Studio Label */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-stone-950/70 backdrop-blur-md mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] text-amber-300 font-medium">
            {STUDIO_CONFIG.name}
          </span>
        </div>

        {/* Main Editorial Headline */}
        <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-stone-100 font-normal leading-[1.08] max-w-4xl animate-fade-in [animation-delay:200ms]">
          {STUDIO_CONFIG.heroHeadline}
        </h1>

        {/* Supporting Text */}
        <p className="mt-6 text-stone-300 text-base sm:text-xl md:text-2xl font-light max-w-2xl leading-relaxed animate-fade-in [animation-delay:400ms]">
          {STUDIO_CONFIG.heroSupportingText}
        </p>

        {/* Primary & Secondary Call to Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 animate-fade-in [animation-delay:600ms]">
          {/* Primary CTA: View Our Work */}
          <a
            href="#portfolio"
            onClick={handleScrollToPortfolio}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-stone-100 hover:bg-amber-400 text-stone-950 font-semibold text-sm tracking-wider uppercase transition-all duration-300 shadow-2xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <span>View Our Work</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>

          {/* Secondary CTA: WhatsApp Us */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-stone-700 bg-stone-900/80 hover:bg-stone-800 hover:border-emerald-500/50 text-stone-100 hover:text-emerald-400 font-semibold text-sm tracking-wider uppercase backdrop-blur-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Subtle Trust & Statistics Row */}
        <div className="mt-16 sm:mt-24 w-full pt-8 border-t border-stone-800/60 grid grid-cols-3 gap-4 sm:gap-8 max-w-3xl animate-fade-in [animation-delay:800ms]">
          {STUDIO_STATS.map(stat => (
            <div key={stat.id} className="flex flex-col items-center">
              <span className="font-editorial text-2xl sm:text-4xl text-amber-400 font-light tracking-tight">
                {stat.value}
              </span>
              <span className="mt-1 text-xs sm:text-sm text-stone-400 tracking-wider font-light text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
