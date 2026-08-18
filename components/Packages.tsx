"use client";

import React from "react";
import { Check, Sparkles, MessageCircle } from "lucide-react";
import { PACKAGES_DATA, STUDIO_CONFIG } from "@/data/studio";
import { SectionHeading } from "./SectionHeading";

export const Packages: React.FC = () => {
  return (
    <section id="packages" className="py-24 bg-stone-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="PRICING PACKAGES"
          title="Invest in Your Memories"
          description="Transparent, tailored investment packages designed for unforgettable celebrations."
        />

        {/* 3 Packages Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PACKAGES_DATA.map(pkg => {
            const isFeatured = pkg.featured;
            const packageWhatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}`;


            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between p-8 rounded-2xl transition-all duration-300 ${
                  isFeatured
                    ? "bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 border-2 border-amber-500/50 shadow-2xl shadow-amber-950/20 transform md:-translate-y-2"
                    : "bg-stone-900/40 border border-stone-800/90 hover:border-stone-700"
                }`}
              >
                {/* Most Popular Badge for Wedding Package */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-400 text-stone-950 text-xs font-semibold uppercase tracking-wider shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  {/* Package Name & Price */}
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-editorial text-2xl text-stone-100 font-normal">
                      {pkg.name}
                    </h3>
                  </div>

                  <p className="mt-4 text-stone-400 text-sm font-light leading-relaxed min-h-[48px]">
                    {pkg.description}
                  </p>

                  <div className="mt-6 pt-6 border-t border-stone-800/80">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs text-stone-400">Starting from</span>
                      <span className="font-editorial text-4xl text-amber-400 font-light">
                        {pkg.price}
                      </span>
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="mt-8 space-y-3.5">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-stone-300 font-light">
                        <div className="w-5 h-5 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 text-amber-400" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* WhatsApp Enquiry Button */}
                <div className="mt-10 pt-6 border-t border-stone-800/60">
                  <a
                    href={packageWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                      isFeatured
                        ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/50"
                        : "bg-stone-800 hover:bg-stone-700 text-stone-100 hover:text-emerald-400 border border-stone-700"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subtle Customization / Demo Pricing Note */}
        <div className="mt-10 text-center">
          <p className="text-xs text-stone-500 tracking-wide font-light">
            Demo pricing — packages can be customized.
          </p>
        </div>
      </div>
    </section>
  );
};

