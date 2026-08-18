"use client";

import React from "react";
import { Camera, MessageCircle, ArrowUp } from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import { STUDIO_CONFIG } from "@/data/studio";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}`;


  return (
    <footer className="bg-stone-950 border-t border-stone-900 pt-16 pb-12 text-stone-400 font-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-stone-900">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-stone-900 border border-amber-500/30 flex items-center justify-center">
                <Camera className="w-4 h-4 text-amber-400" />
              </div>
              <span className="font-editorial text-2xl tracking-wide text-stone-100 font-medium">
                {STUDIO_CONFIG.name}
              </span>
            </div>
            <p className="text-stone-400 text-sm max-w-sm leading-relaxed">
              {STUDIO_CONFIG.tagline}
            </p>
            <p className="text-xs text-stone-500 max-w-sm">
              {STUDIO_CONFIG.shortAbout}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-stone-200 font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {["Home", "Services", "Portfolio", "Packages", "About", "Contact"].map(
                item => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="hover:text-amber-400 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Connect & Social Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-stone-200 font-semibold mb-4">
              Connect With Us
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-amber-400 hover:border-amber-400/50 transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Chat"
                className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/50 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
            <div className="text-xs space-y-1 text-stone-500 pt-2">
              <p>{STUDIO_CONFIG.phone}</p>
              <p>{STUDIO_CONFIG.email}</p>
              <p>{STUDIO_CONFIG.address}</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright & Scroll To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            &copy; {new Date().getFullYear()} {STUDIO_CONFIG.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-stone-400 hover:text-amber-400 transition-colors focus:outline-none"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
