"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiSearch, FiX } from "react-icons/fi";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FaqSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export default function FaqSearchBar({
  value,
  onChange,
  placeholder,
}: FaqSearchBarProps) {
  const reduced = useReducedMotion();

  const searchBarVariant = {
    initial: { opacity: 0, scale: reduced ? 1 : 0.96 },
    animate: { opacity: 1, scale: 1 },
    transition: {
      duration: reduced ? 0.15 : 0.5,
      delay: reduced ? 0 : 0.3,
      ease: EASE,
    },
  };

  return (
    <motion.div {...searchBarVariant} className="relative mx-auto max-w-xl">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search FAQ questions"
        className="w-full rounded-full border border-white/20 bg-white py-4 pr-12 pl-12 font-[family-name:var(--font-lato)] text-sm text-[#102c4c] placeholder-[#6a7b80] shadow-[0_14px_34px_rgba(3,28,44,0.28)] transition-shadow focus:outline-none focus:ring-2 focus:ring-[#087ea5] sm:text-base"
      />
      <FiSearch className="pointer-events-none absolute top-1/2 left-4.5 h-5 w-5 -translate-y-1/2 text-[#087ea5]" />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-4 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#e6f9fb] text-[#087ea5] transition-colors hover:bg-[#d0f0f5]"
        >
          <FiX className="h-4 w-4" />
        </button>
      )}
    </motion.div>
  );
}
