"use client";

import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface HeroSlideControlsProps {
  slides: readonly { id: string }[];
  activeIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

export default function HeroSlideControls({
  slides,
  activeIndex,
  onPrevious,
  onNext,
  onSelect,
}: HeroSlideControlsProps) {
  if (slides.length <= 1) return null;

  return (
    <div className="absolute right-4 bottom-5 z-20 flex items-center gap-2 sm:right-8 sm:bottom-7 lg:right-14">
      <button
        type="button"
        onClick={onPrevious}
        aria-label="Previous hero slide"
        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-xs transition hover:bg-black/60"
      >
        <FiChevronLeft className="h-5 w-5" />
      </button>
      <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-2.5 py-2 backdrop-blur-xs">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => onSelect(index)}
            className={`h-2 cursor-pointer rounded-full transition-all ${
              index === activeIndex
                ? "w-6 bg-[#e1f6fa]"
                : "w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next hero slide"
        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-xs transition hover:bg-black/60"
      >
        <FiChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
