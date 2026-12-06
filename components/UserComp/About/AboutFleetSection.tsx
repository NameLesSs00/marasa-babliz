"use client";

import Image from "next/image";
import { FiAnchor, FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function AboutFleetSection() {
  const { dictionary: dict, locale } = useLocale();
  const s = dict.about.fleet;

  return (
    <section id="our-fleet" className="scroll-mt-24">
      <div className="grid overflow-hidden rounded-[28px] bg-[#102c4c] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-12">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#a9e3ed]">
            <FiAnchor aria-hidden="true" className="h-6 w-6" />
          </div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#a9e3ed]">
            {s.eyebrow}
          </p>
          <h2 className="max-w-lg font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[42px]">
            {s.heading}
          </h2>
          <p className="mt-4 max-w-xl font-[family-name:var(--font-lato)] text-sm leading-relaxed text-white/80 sm:text-base">
            {s.description}
          </p>
          <a
            href={`/${locale}/experiences`}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#102c4c] transition hover:bg-[#e1f6fa]"
          >
            {s.cta}
            <FiArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        <div className="relative min-h-[220px] overflow-hidden bg-[#087ea5] sm:min-h-[280px] lg:min-h-[390px]">
          <Image
            src="/home/ready-to-discover/coral-reef.png"
            alt="Colorful coral and fish beneath the Red Sea"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102c4c]/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#102c4c]/35 lg:to-transparent"
          />
          <p className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-[#102c4c]/45 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm sm:bottom-7 sm:left-7">
            {s.imageCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
