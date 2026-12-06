"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowDown, FiMapPin } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ContactHero() {
  const { dictionary: dict } = useLocale();
  const h = dict.contact.hero;
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#102c4c]">
      <Image
        src="/home/experiences/red-sea-reef-unsplash.jpg"
        alt=""
        fill
        sizes="100vw"
        priority
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#102c4c] via-[#102c4c]/90 to-[#102c4c]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#102c4c]/15"
      />

      <div className="relative mx-auto flex min-h-[370px] max-w-[1240px] items-center px-4 py-12 sm:min-h-[410px] sm:px-6 sm:py-14 lg:min-h-[430px] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0.15 : 0.6,
            ease: EASE,
          }}
          className="max-w-2xl"
        >
          <p className="mb-4 font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.2em] text-[#b8edf5] sm:text-sm">
            {h.eyebrow}
          </p>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[64px]">
            {h.heading}
          </h1>
          <p className="mt-4 max-w-xl font-[family-name:var(--font-lato)] text-sm leading-relaxed text-white/90 sm:mt-5 sm:text-base">
            {h.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7">
            <a
              href="#contact-form"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 font-[family-name:var(--font-lato)] text-sm font-bold text-[#102c4c] transition-colors hover:bg-[#dff6f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {h.cta}
              <FiArrowDown aria-hidden="true" className="h-4 w-4" />
            </a>
            <span className="inline-flex items-center gap-2 font-[family-name:var(--font-lato)] text-sm font-medium text-white/90">
              <FiMapPin aria-hidden="true" className="h-4 w-4 text-[#b8edf5]" />
              {h.location}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
