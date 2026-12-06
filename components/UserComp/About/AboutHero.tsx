"use client";

import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function AboutHero() {
  const { dictionary: dict, locale } = useLocale();
  const h = dict.about.hero;

  return (
    <section className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-[#102c4c] sm:min-h-[420px] lg:min-h-[500px]">
      <Image
        src="/home/DivingCourses/Gemini_Generated_Image_fdmthjfdmthjfdmt 1.png"
        alt=""
        fill
        sizes="100vw"
        priority
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#071d33] via-[#102c4c]/80 to-[#102c4c]/20"
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a9e3ed] sm:mb-4 sm:text-sm">
            {h.eyebrow}
          </p>
          <h1 className="max-w-3xl font-[family-name:var(--font-cormorant)] text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-7xl">
            {h.heading}
          </h1>
          <p className="mt-4 max-w-2xl font-[family-name:var(--font-lato)] text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base lg:text-lg">
            {h.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <a
              href={`/${locale}/experiences`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#102c4c] transition hover:bg-[#e1f6fa]"
            >
              {h.ctaPrimary}
              <FiArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
