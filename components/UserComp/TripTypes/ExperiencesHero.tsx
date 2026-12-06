"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import SafeImage from "@/shared/components/SafeImage";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ExperiencesHero() {
  const { dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const copy = dictionary.tripTypesPage;

  return (
    <section
      style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
      className="relative h-[320px] w-full overflow-hidden bg-[#09395a] text-white sm:h-[400px] lg:h-[500px]"
    >
      <SafeImage
        src="/home/experiences/red-sea-reef-unsplash.jpg"
        alt="Colorful reef fish swimming above a Red Sea coral garden"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_45%]"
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
          initial={shouldReduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-[780px] pb-8 sm:pb-0"
        >
          <p className="mb-[15px] flex items-center gap-[10px] text-xs font-extrabold uppercase tracking-[0.15em] text-[#b5e8e4]">
            <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#e1f6fa]" />
            {copy.heroEyebrow}
          </p>
          <h1 className="max-w-[760px] text-[34px] font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-[48px] lg:text-[72px]">
            <span>{copy.title}</span>
          </h1>
          <p className="mb-6 mt-4 max-w-[560px] text-sm leading-[1.5] text-[#e4f1ef] sm:mb-7 sm:mt-5 sm:text-lg">
            {copy.subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
