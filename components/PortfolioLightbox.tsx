"use client";

import React, { useEffect, useCallback, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, MapPin, Tag } from "lucide-react";
import { PortfolioItem } from "@/data/portfolio";

interface PortfolioLightboxProps {
  items: PortfolioItem[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const PortfolioLightbox: React.FC<PortfolioLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onSelectIndex
}) => {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const currentItem = isOpen ? items[currentIndex] : null;

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const handlePrev = useCallback(() => {
    if (currentIndex === null || items.length === 0) return;
    const newIndex = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    onSelectIndex(newIndex);
  }, [currentIndex, items.length, onSelectIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex === null || items.length === 0) return;
    const newIndex = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    onSelectIndex(newIndex);
  }, [currentIndex, items.length, onSelectIndex]);

  // Focus management and keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    // Focus close button on mount
    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    // Prevent body scroll when lightbox is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handlePrev, handleNext, onClose]);

  // Touch Swipe Handling for Mobile Devices
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || touchStartY === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;

    // Ensure horizontal gesture is intentional and exceeds vertical movement
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        // Swiped right -> go to previous
        handlePrev();
      } else {
        // Swiped left -> go to next
        handleNext();
      }
    }

    setTouchStartX(null);
    setTouchStartY(null);
  };

  if (!isOpen || !currentItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-stone-950/95 backdrop-blur-2xl transition-opacity duration-300 select-none animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo lightbox: ${currentItem.title}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. Header / Top Bar Controls */}
      <header
        className="relative z-20 w-full px-4 py-3 sm:px-8 sm:py-5 flex items-center justify-between border-b border-stone-800/60 bg-stone-950/80 backdrop-blur-md"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex flex-col min-w-0 pr-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-widest text-amber-400 font-semibold">
              {currentItem.category}
            </span>
            {currentItem.tag && (
              <>
                <span className="text-stone-600 text-xs">&bull;</span>
                <span className="text-[11px] tracking-wide text-stone-400 font-medium">
                  {currentItem.tag}
                </span>
              </>
            )}
          </div>
          <h2 className="font-editorial text-base sm:text-xl text-stone-100 font-normal truncate mt-0.5">
            {currentItem.title}
          </h2>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Image Counter Badge */}
          <div className="px-3 py-1.5 rounded-full bg-stone-900/90 border border-stone-800 text-xs tracking-wider text-stone-300 font-mono">
            <span>{currentIndex + 1}</span>
            <span className="text-stone-600 mx-1">/</span>
            <span className="text-stone-400">{items.length}</span>
          </div>

          {/* Close Button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo lightbox"
            className="p-2.5 rounded-full bg-stone-900 border border-stone-800 text-stone-300 hover:text-amber-400 hover:border-amber-400/50 hover:bg-stone-850 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* 2. Main Center Stage (Image + Navigation Buttons) */}
      <main
        className="relative flex-1 w-full max-w-7xl mx-auto p-2 sm:p-6 md:p-8 flex items-center justify-center overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Previous Button */}
        <button
          type="button"
          onClick={e => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous photograph"
          className="absolute left-2 sm:left-4 z-20 p-3 sm:p-3.5 rounded-full bg-stone-900/80 hover:bg-stone-900 border border-stone-800/90 text-stone-200 hover:text-amber-400 hover:border-amber-400/40 active:scale-95 transition-all shadow-xl backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={e => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next photograph"
          className="absolute right-2 sm:right-4 z-20 p-3 sm:p-3.5 rounded-full bg-stone-900/80 hover:bg-stone-900 border border-stone-800/90 text-stone-200 hover:text-amber-400 hover:border-amber-400/40 active:scale-95 transition-all shadow-xl backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Display Image Container */}
        <div className="relative w-full h-full max-h-[72vh] sm:max-h-[76vh] flex items-center justify-center">
          <img
            key={currentItem.id}
            src={currentItem.image || currentItem.imageUrl}
            alt={currentItem.alt}
            className="max-h-full max-w-full w-auto h-auto object-contain rounded-lg shadow-2xl border border-stone-800/70 transition-all duration-300 ease-out animate-fade-in"
          />
        </div>
      </main>

      {/* 3. Footer / Details & Navigation Hints */}
      <footer
        className="relative z-20 w-full px-4 py-3 sm:px-8 sm:py-4 flex flex-col sm:flex-row items-center justify-between border-t border-stone-800/60 bg-stone-950/80 backdrop-blur-md gap-2"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-xs text-stone-400">
          {currentItem.location && (
            <span className="inline-flex items-center gap-1.5 text-stone-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{currentItem.location}</span>
            </span>
          )}
          <span className="hidden sm:inline text-stone-600">&bull;</span>
          <span className="hidden sm:inline text-stone-400 italic">
            Lens & Light Editorial Studio Archive
          </span>
        </div>

        {/* Keyboard and Gesture Navigation Guide */}
        <div className="text-center sm:text-right">
          <p className="text-[11px] text-stone-400 tracking-wider">
            <span className="hidden sm:inline">
              Use <kbd className="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-800 text-stone-300 font-mono text-[10px]">&larr;</kbd> <kbd className="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-800 text-stone-300 font-mono text-[10px]">&rarr;</kbd> to navigate &bull; <kbd className="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-800 text-stone-300 font-mono text-[10px]">Esc</kbd> to close
            </span>
            <span className="sm:hidden text-stone-400">
              Swipe left / right to navigate &bull; Tap backdrop to close
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
};

