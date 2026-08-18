import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { Packages } from "@/components/Packages";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950 text-stone-100 relative selection:bg-amber-400/20 selection:text-amber-300">
      {/* 1. Sticky Navbar */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Services Section */}
      <Services />

      {/* 4. Portfolio Gallery & Lightbox */}
      <Portfolio />

      {/* 5. Pricing Packages Section */}
      <Packages />

      {/* 6. About Studio Section */}
      <About />

      {/* 7. Testimonials Section */}
      <Testimonials />

      {/* 8. Contact Section (Direct Actions & Studio Info) */}
      <Contact />


      {/* 9. Footer */}
      <Footer />

      {/* Reusable Floating WhatsApp Button */}
      <WhatsAppButton variant="floating" />
    </main>
  );
}
