"use client";

import React from "react";
import {
  Heart,
  Camera,
  PartyPopper,
  Baby,
  Sun,
  UserCheck,
  ArrowUpRight
} from "lucide-react";
import { SERVICES_DATA, STUDIO_CONFIG } from "@/data/studio";
import { SectionHeading } from "./SectionHeading";

const iconMap = {
  Heart: Heart,
  Camera: Camera,
  PartyPopper: PartyPopper,
  Baby: Baby,
  Sun: Sun,
  UserCheck: UserCheck
};

export const Services: React.FC = () => {
  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}`;

  return (
    <section id="services" className="py-24 bg-stone-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="OUR EXPERTISE"
          title="Editorial Photography Services"
          description="Crafted with precision, artistic sensitivity, and timeless storytelling for life's most precious occasions."
        />

        {/* Refined Editorial List / Grid Layout (01 to 06) */}
        <div className="mt-16 border-t border-stone-800 divide-y divide-stone-800/80">
          {SERVICES_DATA.map(service => {
            const IconComponent = iconMap[service.iconName];

            return (
              <a
                key={service.id}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"

                className="group block py-8 sm:py-10 transition-all duration-300 hover:bg-stone-900/30 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-xl"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  {/* Number & Icon */}
                  <div className="flex items-center gap-6 md:w-1/3">
                    <span className="font-editorial text-2xl sm:text-3xl text-amber-400/60 group-hover:text-amber-400 transition-colors font-light">
                      {service.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 group-hover:border-amber-400/40 flex items-center justify-center text-amber-400 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-editorial text-xl sm:text-2xl text-stone-100 font-normal group-hover:text-amber-400 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  {/* Short Description */}
                  <p className="text-stone-400 text-sm sm:text-base font-light md:w-1/2 group-hover:text-stone-300 transition-colors">
                    {service.description}
                  </p>

                  {/* Visual Indicator Arrow */}
                  <div className="hidden md:flex items-center justify-end w-12 text-stone-600 group-hover:text-amber-400 transition-colors">
                    <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
