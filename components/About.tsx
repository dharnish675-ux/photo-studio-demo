"use client";

import React from "react";
import { STUDIO_CONFIG, STUDIO_STATS } from "@/data/studio";
import { SectionHeading } from "./SectionHeading";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-stone-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Image Side */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-stone-800 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1200&q=85"
                alt="Lens & Light Studio Photographer in Action"
                className="w-full h-[480px] sm:h-[560px] object-cover zoom-on-hover filter brightness-95"
              />
            </div>
            {/* Subtle Editorial Accent Frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-amber-500/20 rounded-2xl -z-0 hidden sm:block" />
          </div>

          {/* Editorial Text & Statistics Side */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <SectionHeading
              subtitle="OUR STORY"
              title={STUDIO_CONFIG.fullAboutTitle}
              centered={false}
            />

            <div className="mt-8 space-y-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              {STUDIO_CONFIG.fullAboutText.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Statistics Grid */}
            <div className="mt-12 pt-8 border-t border-stone-800/80 grid grid-cols-3 gap-6">
              {STUDIO_STATS.map(stat => (
                <div key={stat.id} className="flex flex-col">
                  <span className="font-editorial text-3xl sm:text-4xl text-amber-400 font-light">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-xs sm:text-sm text-stone-400 font-light tracking-wide">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
