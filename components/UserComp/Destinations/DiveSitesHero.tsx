"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import SafeImage from "@/shared/components/SafeImage";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function DiveSitesHero() {
  const { dictionary } = useLocale();
  const reduced = useReducedMotion();
  const copy = dictionary.destinations.header;

  return (
    <section
      style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
      className="relative h-[320px] w-full overflow-hidden bg-[#09395a] text-white sm:h-[400px] lg:h-[500px]"
    >
      <SafeImage
        src="/home/ready-to-discover/coral-reef.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_center]"
        placeholderVariant="dark"
        placeholderSize="lg"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #072b4cf0 0%, #073956d9 28%, #073c6780 59%, #063b6018 100%), linear-gradient(0deg, #05334b80, transparent 30%, transparent 82%, #032d4e9e)",
        }}
      />

      <div className="relative z-10 mx-auto flex h-full w-[calc(100%-36px)] max-w-[1240px] items-end md:w-[calc(100%-56px)] sm:items-center xl:w-[calc(100%-112px)]">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.6, ease: EASE }}
          className="max-w-[780px] pb-8 sm:pb-0"
        >
          <p className="mb-[15px] flex items-center gap-[10px] text-xs font-extrabold uppercase tracking-[0.15em] text-[#b5e8e4]">
            <span
              aria-hidden="true"
              className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#e1f6fa]"
            />
            {copy.eyebrow}
          </p>
          <h1 className="max-w-[760px] text-[34px] font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-[48px] lg:text-[72px]">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-[620px] text-sm leading-[1.5] text-[#e4f1ef] sm:mt-5 sm:text-lg">
            {copy.subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
