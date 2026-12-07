"use client";

import { motion, useReducedMotion } from "framer-motion";

interface HeroCompassStampProps {
  topLabel?: string;
  bottomLabel?: string;
}

export default function HeroCompassStamp({
  topLabel = "THE RED SEA",
  bottomLabel = "23° NORTH",
}: HeroCompassStampProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldReduce ? undefined : { opacity: 0, scale: 0.92 }}
      animate={
        shouldReduce
          ? undefined
          : {
              opacity: 1,
              scale: 1,
              y: [0, -6, 0],
            }
      }
      transition={
        shouldReduce
          ? undefined
          : {
              opacity: { duration: 0.6, delay: 0.3 },
              scale: { duration: 0.6, delay: 0.3 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }
      }
      className="pointer-events-none absolute right-6 bottom-[100px] hidden h-[142px] w-[142px] rotate-[9deg] place-content-center rounded-full border-[1.5px] border-dashed border-white/75 bg-[#07324d]/25 text-center text-[10px] leading-[1.45] tracking-[0.13em] text-white backdrop-blur-[3px] lg:grid"
    >
      <svg
        aria-hidden="true"
        className="mx-auto h-[55px] w-[55px] text-white"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        viewBox="0 0 135 135"
      >
        <circle cx="65" cy="65" r="47" />
        <circle cx="65" cy="65" r="38" strokeDasharray="2 6" />
        <path d="m82 41-11 30-30 18 13-31Z" fill="#e1f6fa" />
        <path d="M65 9v10m0 92v10M9 65h10m92 0h10" />
      </svg>
      <span>
        {topLabel}
        <br />
        <b className="text-[12px] tracking-[0.1em]">{bottomLabel}</b>
      </span>
    </motion.div>
  );
}
