"use client";

import { FiEye, FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function AboutVision() {
  const { dictionary: dict } = useLocale();
  const s = dict.about.vision;

  return (
    <section className="h-full w-full">
        <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#d6eaf0] bg-white p-6 sm:p-8 lg:p-9">
          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087ea5]">
                {s.eyebrow}
              </p>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e1f6fa] text-[#102c4c]">
                <FiEye aria-hidden="true" className="h-5 w-5" />
              </div>
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold tracking-tight text-[#102c4c] sm:text-4xl lg:text-[40px]">
                {s.heading}
            </h2>

            <h3 className="mb-4 mt-4 font-[family-name:var(--font-cormorant)] text-xl font-semibold leading-snug text-[#102c4c] sm:text-2xl lg:text-[25px]">
              {s.statement}
            </h3>

            <p className="font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#344b5f] sm:text-base">
              {s.description}
            </p>
          </div>

          <div className="mt-6 border-t border-[#d6eaf0] pt-5">
            <div className="flex items-center gap-2 font-[family-name:var(--font-lato)] text-xs font-semibold text-[#102c4c] sm:text-sm">
              <FiArrowRight aria-hidden="true" className="h-4 w-4 text-[#087ea5]" />
              <span>{s.footer}</span>
            </div>
          </div>
        </div>
    </section>
  );
}
