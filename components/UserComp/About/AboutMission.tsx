"use client";

import { FiTarget, FiCheck, FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function AboutMission() {
  const { dictionary: dict } = useLocale();
  const s = dict.about.mission;

  return (
    <section id="vision-mission" className="h-full w-full scroll-mt-24">
        <div className="flex h-full flex-col justify-between rounded-[24px] bg-[#102c4c] p-6 text-white sm:p-8 lg:p-9">
          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-[40px] font-bold text-white tracking-tight">
                {s.heading}
              </h2>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#a9e3ed]">
                <FiTarget aria-hidden="true" className="h-5 w-5" />
              </div>
            </div>

            <h3 className="mb-6 font-[family-name:var(--font-cormorant)] text-xl font-semibold leading-snug text-white sm:text-2xl lg:text-[25px]">
              {s.statement}
            </h3>

            <ul className="space-y-3.5">
              {s.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <FiCheck aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#a9e3ed]" />
                  <span className="font-[family-name:var(--font-lato)] text-xs leading-relaxed text-white/85 sm:text-sm">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2 font-[family-name:var(--font-lato)] text-xs font-semibold text-[#a9e3ed] sm:text-sm">
              <FiArrowRight aria-hidden="true" className="h-4 w-4" />
              <span>{s.footer}</span>
            </div>
          </div>
        </div>
    </section>
  );
}
