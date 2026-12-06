"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiHelpCircle } from "react-icons/fi";
import { LuWaves } from "react-icons/lu";
import { Dictionary } from "@/features/i18n/i18nConfig";
import FaqSearchBar from "./FaqSearchBar";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FaqHeroProps {
  dict: Dictionary["faq"]["hero"];
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function FaqHero({
  dict,
  searchQuery,
  onSearchChange,
}: FaqHeroProps) {
  const reduced = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0.15 : 0.55,
      delay: reduced ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <section className="relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_85%_10%,#115c78_0%,#07344f_65%,#062b46_100%)] pt-16 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
      {/* Offset Corner Background Icons */}
      <FiHelpCircle
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute top-6 -right-4 z-0 h-28 w-28 rotate-12 select-none text-[#a6e3e7]/12 sm:top-10 sm:right-10 sm:h-36 sm:w-36"
      />
      <LuWaves
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute bottom-4 -left-6 z-0 h-40 w-40 -rotate-12 select-none text-[#a6e3e7]/10 sm:bottom-8 sm:left-6 sm:h-52 sm:w-52"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] text-center md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
        <motion.p
          {...fadeUp(0)}
          className="mb-[15px] inline-flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#b5e8e4]"
        >
          <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#ff9c20]" />
          <span>{dict.eyebrow}</span>
        </motion.p>

        <motion.h1
          {...fadeUp(0.1)}
          className="mx-auto max-w-3xl font-[family-name:var(--font-lato)] text-[38px] font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-[50px] lg:text-[62px]"
        >
          {dict.heading}
        </motion.h1>

        <motion.p
          {...fadeUp(0.2)}
          className="mx-auto mt-4 mb-9 max-w-2xl font-[family-name:var(--font-lato)] text-[16px] leading-[1.65] text-[#d0e4e3] sm:text-[18px]"
        >
          {dict.description}
        </motion.p>

        <FaqSearchBar
          value={searchQuery}
          onChange={onSearchChange}
          placeholder={dict.searchPlaceholder}
        />
      </div>

      {/* Bottom Wave Divider into Sand Body */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-px left-0 h-[36px] w-full sm:h-[60px]"
      >
        <path
          d="M0 40 C240 96 480 0 720 44 C960 88 1200 12 1440 52 L1440 96 L0 96 Z"
          fill="#fff6e8"
        />
      </svg>
    </section>
  );
}
