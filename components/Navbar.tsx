"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Camera, MessageCircle } from "lucide-react";
import { STUDIO_CONFIG } from "@/data/studio";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Packages", href: "#packages" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section for highlight
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll and listen for Escape key when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMobileMenuOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "unset";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);


  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}`;


  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-stone-950/90 backdrop-blur-md border-b border-stone-800/80 py-4 shadow-xl"
          : "bg-gradient-to-b from-stone-950/80 via-stone-950/40 to-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={e => handleNavClick(e, "#hero")}
          className="group flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400/50 rounded-lg p-1"
        >
          <div className="w-9 h-9 rounded-full bg-stone-900 border border-amber-500/30 flex items-center justify-center group-hover:border-amber-400 transition-colors">
            <Camera className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-editorial text-xl sm:text-2xl tracking-wide text-stone-100 font-medium group-hover:text-amber-400 transition-colors">
              {STUDIO_CONFIG.name}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-stone-400 hidden sm:block">
              Photography Studio
            </span>

          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map(link => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={e => handleNavClick(e, link.href)}
                className={`text-sm tracking-wide transition-all duration-300 hover:text-amber-400 relative py-1 ${
                  isActive
                    ? "text-amber-400 font-medium"
                    : "text-stone-300 font-normal"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-full animate-fade-in" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop WhatsApp CTA */}
        <div className="hidden md:flex items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-emerald-600/90 hover:bg-emerald-500 text-white border border-emerald-500/40 shadow-lg shadow-emerald-950/50 hover:shadow-emerald-900/60 transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle Navigation Menu"
          className="md:hidden p-2 rounded-lg bg-stone-900/80 border border-stone-800 text-stone-200 hover:text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[73px] z-40 md:hidden flex flex-col bg-stone-950/95 backdrop-blur-xl border-t border-stone-800 p-6 animate-fade-in">
          <div className="flex flex-col gap-6 my-auto">
            {NAV_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={e => handleNavClick(e, link.href)}
                className="text-2xl font-editorial tracking-wide text-stone-200 hover:text-amber-400 transition-colors py-2 border-b border-stone-900"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-stone-900 flex flex-col gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-full text-sm font-semibold tracking-wider uppercase bg-emerald-600 text-white shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
            <p className="text-center text-xs text-stone-400 tracking-wider">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
