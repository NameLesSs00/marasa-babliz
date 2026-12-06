"use client";

import Image from "next/image";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function AboutWhoWeAre() {
  const { dictionary: dict } = useLocale();
  const s = dict.about.whoWeAre;

  return (
    <section id="who-we-are" className="w-full scroll-mt-24">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#087ea5]">
            {s.eyebrow}
          </p>
          <h2 className="mb-4 font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight tracking-tight text-[#102c4c] sm:text-4xl lg:text-[42px]">
              {s.heading}
          </h2>

          <p className="mb-4 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#344b5f] sm:text-base">
              {s.para1}
          </p>

          <p className="mb-6 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#344b5f] sm:mb-7 sm:text-base">
              {s.para2}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {s.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#d6eaf0] bg-white/80 px-3.5 py-2 font-[family-name:var(--font-lato)] text-xs font-semibold text-[#102c4c]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#d6edf3] shadow-[0_20px_50px_-32px_rgba(16,44,76,0.55)]">
          <Image
            src="/home/WhyChooseUs/diver-underwater.jpg"
            alt="A diver exploring the reef alongside a sea turtle"
            fill
            sizes="(max-width: 1024px) 100vw, 680px"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102c4c]/35 via-transparent to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
