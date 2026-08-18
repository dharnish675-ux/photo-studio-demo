"use client";

import React from "react";
import {
  MessageCircle,
  PhoneCall,
  MapPin,
  Clock,
  Mail,
  ArrowUpRight
} from "lucide-react";
import { STUDIO_CONFIG } from "@/data/studio";
import { SectionHeading } from "./SectionHeading";

export const Contact: React.FC = () => {
  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}`;


  const phoneUrl = `tel:${STUDIO_CONFIG.phone.replace(/\s+/g, "")}`;

  return (
    <section id="contact" className="py-24 sm:py-32 bg-stone-900/40 relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-amber-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          subtitle="GET IN TOUCH"
          title="Your story deserves to be remembered."
          description="We'd love to hear from you. Connect with us directly to check date availability, discuss shoot ideas, or visit our studio."
        />

        {/* 1. Three Prominent Direct Action Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Action 1: WhatsApp Us */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative p-8 rounded-2xl bg-stone-900/90 hover:bg-stone-900 border border-emerald-500/30 hover:border-emerald-400/60 shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <span className="p-2 rounded-full bg-stone-800 text-stone-400 group-hover:text-emerald-400 group-hover:bg-emerald-500/10 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <h3 className="font-editorial text-2xl text-stone-100 font-normal mt-6">
                WhatsApp Us
              </h3>
              <p className="mt-2 text-sm text-stone-400 font-light leading-relaxed">
                Chat with us about your photography requirements.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-stone-800/80 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 group-hover:text-emerald-300">
              <span>Start Conversation &rarr;</span>
            </div>
          </a>

          {/* Action 2: Call Studio */}
          <a
            href={phoneUrl}
            className="group relative p-8 rounded-2xl bg-stone-900/90 hover:bg-stone-900 border border-amber-500/30 hover:border-amber-400/60 shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 group-hover:bg-amber-500/20 transition-all">
                  <PhoneCall className="w-7 h-7" />
                </div>
                <span className="p-2 rounded-full bg-stone-800 text-stone-400 group-hover:text-amber-400 group-hover:bg-amber-500/10 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <h3 className="font-editorial text-2xl text-stone-100 font-normal mt-6">
                Call Studio
              </h3>
              <p className="mt-2 text-sm text-stone-400 font-light leading-relaxed">
                Speak directly with our team.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-stone-800/80 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 group-hover:text-amber-300">
              <span>{STUDIO_CONFIG.phone} &rarr;</span>
            </div>
          </a>

          {/* Action 3: Get Directions */}
          <a
            href={STUDIO_CONFIG.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative p-8 rounded-2xl bg-stone-900/90 hover:bg-stone-900 border border-stone-800 hover:border-stone-700 shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-stone-800 border border-stone-700 flex items-center justify-center text-amber-400 group-hover:scale-110 group-hover:bg-stone-750 transition-all">
                  <MapPin className="w-7 h-7" />
                </div>
                <span className="p-2 rounded-full bg-stone-800 text-stone-400 group-hover:text-amber-400 group-hover:bg-stone-700 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <h3 className="font-editorial text-2xl text-stone-100 font-normal mt-6">
                Get Directions
              </h3>
              <p className="mt-2 text-sm text-stone-400 font-light leading-relaxed">
                Find our studio on Google Maps.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-stone-800/80 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-300 group-hover:text-amber-400">
              <span>View On Maps &rarr;</span>
            </div>
          </a>
        </div>

        {/* 2. Studio Information Details Section */}
        <div className="mt-14 max-w-5xl mx-auto p-8 sm:p-10 rounded-2xl bg-stone-950/80 border border-stone-800/90 shadow-2xl backdrop-blur-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-stone-800/80">
            {/* Studio Address */}
            <div className="flex items-start gap-4 md:pr-6">
              <div className="w-11 h-11 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-stone-400 font-semibold">
                  Studio Address
                </h4>
                <p className="mt-2 text-sm text-stone-200 font-light leading-relaxed">
                  {STUDIO_CONFIG.address}
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-4 pt-6 md:pt-0 md:px-6">
              <div className="w-11 h-11 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-stone-400 font-semibold">
                  Opening Hours
                </h4>
                <p className="mt-2 text-sm text-stone-200 font-light leading-relaxed">
                  {STUDIO_CONFIG.openingHours}
                </p>
              </div>
            </div>

            {/* Direct Contacts */}
            <div className="flex items-start gap-4 pt-6 md:pt-0 md:pl-6">
              <div className="w-11 h-11 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-stone-400 font-semibold">
                  Phone & Email
                </h4>
                <p className="mt-2 text-sm text-stone-200 font-light">
                  <a href={phoneUrl} className="hover:text-amber-400 transition-colors">
                    {STUDIO_CONFIG.phone}
                  </a>
                </p>
                <p className="mt-1 text-sm text-stone-400 font-light">
                  <a href={`mailto:${STUDIO_CONFIG.email}`} className="hover:text-amber-400 transition-colors">
                    {STUDIO_CONFIG.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

