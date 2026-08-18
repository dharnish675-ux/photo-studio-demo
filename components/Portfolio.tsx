"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { ArrowRight, Eye, Camera, ArrowUpRight, Sparkles } from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  FilterCategory
} from "@/data/portfolio";
import { STUDIO_CONFIG } from "@/data/studio";
import { SectionHeading } from "./SectionHeading";
import { PortfolioLightbox } from "./PortfolioLightbox";

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter items based on active category
  const filteredItems = useMemo(() => {
    if (activeCategory === "All") {
      return PORTFOLIO_ITEMS;
    }
    return PORTFOLIO_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  // Compute category counts for badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PORTFOLIO_ITEMS.length };
    PORTFOLIO_CATEGORIES.forEach(cat => {
      if (cat !== "All") {
        counts[cat] = PORTFOLIO_ITEMS.filter(i => i.category === cat).length;
      }
    });
    return counts;
  }, []);

  const openLightbox = (item: PortfolioItem) => {
    const index = filteredItems.findIndex(i => i.id === item.id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-stone-950 relative overflow-hidden">
      {/* Subtle background ambient light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-96 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          subtitle="PORTFOLIO"
          title="Stories We've Captured"
          description="A curated visual anthology of intimate vows, quiet glances, raw celebrations, and timeless portraiture."
        />

        {/* 1. Category Filter Navigation Bar */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {PORTFOLIO_CATEGORIES.map(category => {
            const isActive = activeCategory === category;
            const count = categoryCounts[category] || 0;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`group inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isActive
                    ? "bg-amber-400 text-stone-950 shadow-lg shadow-amber-400/20 font-semibold"
                    : "bg-stone-900/90 border border-stone-800 text-stone-400 hover:text-stone-100 hover:border-stone-700 hover:bg-stone-850"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] sm:text-[11px] px-1.5 py-0.5 rounded-full font-mono transition-colors ${
                    isActive
                      ? "bg-stone-950/20 text-stone-950 font-bold"
                      : "bg-stone-800 text-stone-400 group-hover:text-stone-300"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2. Masonry Gallery Display */}
        {filteredItems.length > 0 ? (
          <div className="mt-12 columns-2 md:columns-3 lg:columns-3 xl:columns-4 gap-4 sm:gap-6">
            {filteredItems.map((item, index) => {
              const imageSrc = item.image || item.imageUrl;
              const isPriority = index < 4;

              return (
                <div
                  key={item.id}
                  onClick={() => openLightbox(item)}
                  onKeyDown={e => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openLightbox(item);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View full photo: ${item.title}`}
                  className="group relative break-inside-avoid mb-4 sm:mb-6 rounded-xl overflow-hidden bg-stone-900/80 border border-stone-800/80 cursor-pointer shadow-md hover:shadow-2xl hover:border-amber-400/30 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {/* Aspect Ratio Container for Layout Stability */}
                  <div className={`relative w-full ${item.aspectRatioClass || "aspect-[3/4]"} overflow-hidden bg-stone-900`}>
                    <Image
                      src={imageSrc}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      priority={isPriority}
                      loading={isPriority ? "eager" : "lazy"}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.96] group-hover:brightness-105"
                    />

                    {/* Subtle Elegant Hover Overlay (Desktop & Tablet) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/40 to-stone-950/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 sm:p-5 flex flex-col justify-between">
                      {/* Top Action Icon */}
                      <div className="flex justify-end transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="p-2 sm:p-2.5 rounded-full bg-stone-900/90 border border-stone-700/80 text-amber-400 shadow-lg backdrop-blur-md">
                          <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </span>
                      </div>

                      {/* Bottom Info & CTA */}
                      <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-amber-400 font-semibold">
                            {item.category}
                          </span>
                          {item.location && (
                            <>
                              <span className="text-stone-600 text-[10px]">&bull;</span>
                              <span className="text-[10px] sm:text-[11px] text-stone-400 font-normal truncate">
                                {item.location}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="font-editorial text-sm sm:text-base md:text-lg text-stone-100 font-normal leading-snug line-clamp-2">
                          {item.title}
                        </h3>

                        <div className="mt-2 inline-flex items-center gap-1 text-[11px] sm:text-xs text-stone-300 font-medium group-hover:text-amber-300 transition-colors">
                          <span>View Photo</span>
                          <ArrowRight className="w-3 h-3 text-amber-400 transform group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* 3. Empty State */
          <div className="mt-16 text-center py-16 px-4 rounded-2xl border border-stone-800 bg-stone-900/40 backdrop-blur-sm max-w-md mx-auto">
            <div className="w-12 h-12 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center mx-auto text-amber-400 mb-4">
              <Camera className="w-6 h-6" />
            </div>
            <h3 className="font-editorial text-lg text-stone-200 font-normal">
              No photographs in this category yet.
            </h3>
            <p className="mt-1 text-sm text-stone-400">
              We frequently update our portfolio with recent editorial stories.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-6 px-5 py-2.5 rounded-full bg-stone-900 border border-stone-700 text-stone-200 hover:text-amber-400 hover:border-amber-400/50 text-xs font-semibold tracking-wider transition-all"
            >
              View All Photographs
            </button>
          </div>
        )}

        {/* 4. Portfolio CTA Section */}
        <div className="mt-20 sm:mt-24 text-center flex flex-col items-center border-t border-stone-800/80 pt-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Behind The Lens</span>
          </div>

          <h3 className="font-editorial text-2xl sm:text-3xl text-stone-100 font-normal tracking-tight">
            See More of Our Work
          </h3>

          <p className="mt-2.5 text-stone-400 text-sm sm:text-base max-w-lg mx-auto font-normal">
            Follow our latest stories, shoots and behind-the-scenes moments.
          </p>


          <a
            href={STUDIO_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-amber-400/30 bg-stone-900 hover:bg-stone-850 text-stone-100 hover:text-amber-400 hover:border-amber-400/60 text-sm font-semibold tracking-wider transition-all duration-300 shadow-xl group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <InstagramIcon className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
            <span>Follow us on Instagram &rarr;</span>
          </a>
        </div>
      </div>

      {/* 5. Custom Accessible Lightbox Modal */}
      <PortfolioLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={index => setLightboxIndex(index)}
      />
    </section>
  );
};

