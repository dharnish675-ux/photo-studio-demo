"use client";

import React from "react";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/studio";
import { SectionHeading } from "./SectionHeading";

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-stone-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="CLIENT STORIES"
          title="Kind Words From Our Clients"
          description="Real experiences from couples and clients who trusted us with their unforgettable moments."
        />

        {/* 3 Testimonials Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map(testimonial => (
            <div
              key={testimonial.id}
              className="relative p-8 rounded-2xl bg-stone-900/40 border border-stone-800/80 flex flex-col justify-between hover:border-stone-700 transition-colors"
            >
              <div>
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-amber-500/30 mb-6" />

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="font-editorial text-lg text-stone-200 font-light leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Author Details */}
              <div className="mt-8 pt-6 border-t border-stone-800/60 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-stone-100 tracking-wide">
                    {testimonial.name}
                  </h3>
                  <p className="text-xs text-amber-400/80 font-medium">
                    {testimonial.role} &bull; {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
