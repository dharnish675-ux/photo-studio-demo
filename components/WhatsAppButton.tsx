"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { STUDIO_CONFIG } from "@/data/studio";

interface WhatsAppButtonProps {
  variant?: "floating" | "primary" | "outline" | "text";
  label?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  variant = "primary",
  label = "WhatsApp Us",
  className = "",
  size = "md"
}) => {
  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}`;

  if (variant === "floating") {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 group flex items-center justify-center p-4 rounded-full bg-emerald-600 text-white shadow-2xl hover:bg-emerald-500 hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-stone-900"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping pointer-events-none" />
        <MessageCircle className="w-6 h-6 relative z-10" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-sm font-medium pl-0 group-hover:pl-2">
          WhatsApp Us
        </span>
      </a>
    );
  }

  const sizeClasses = {
    sm: "px-4 py-2 text-xs gap-1.5",
    md: "px-6 py-3 text-sm gap-2",
    lg: "px-8 py-4 text-base gap-2.5"
  }[size];

  const variantClasses = {
    primary:
      "bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-500/30 shadow-lg shadow-emerald-950/40",
    outline:
      "border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-400",
    text: "text-emerald-400 hover:text-emerald-300 underline-offset-4 hover:underline p-0"
  }[variant];

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-stone-900 ${sizeClasses} ${variantClasses} ${className}`}
    >
      <MessageCircle className={size === "sm" ? "w-4 h-4" : "w-5 h-5"} />
      <span>{label}</span>
    </a>
  );
};

