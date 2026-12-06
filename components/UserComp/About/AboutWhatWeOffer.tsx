"use client";

import {
  FiAnchor,
  FiAward,
  FiCompass,
  FiHome,
  FiMapPin,
} from "react-icons/fi";
import { FaCar } from "react-icons/fa6";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const PILLAR_ICONS = [FiAnchor, FiMapPin, FiAward, FiHome, FaCar, FiCompass];

export default function AboutWhatWeOffer() {
  const { dictionary: dict } = useLocale();
  const s = dict.about.whatWeOffer;
  const reduced = useReducedMotion();

  return (
    <section id="what-we-offer" className="w-full scroll-mt-24">
      <div className="rounded-[28px] border border-[#d6eaf0] bg-white p-6 sm:p-8 lg:p-10">
        <div className="mb-7 sm:mb-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#087ea5]">
            {s.eyebrow}
          </p>
          <h2 className="mb-2 font-[family-name:var(--font-cormorant)] text-3xl font-bold tracking-tight text-[#102c4c] sm:mb-3 sm:text-4xl lg:text-[42px]">
            {s.heading}
          </h2>

          <p className="max-w-3xl font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#344b5f] sm:text-base">
            {s.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {s.pillars.map((pillar, i) => {
            const Icon = PILLAR_ICONS[i] ?? FiCompass;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: reduced ? 0 : 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: reduced ? 0.1 : 0.45,
                  delay: reduced ? 0 : i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-5 transition-colors hover:border-[#9bcbd8] hover:bg-[#eff9fb] sm:p-6"
              >
                <div>
                  <div className="mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102c4c] text-[#a9e3ed]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>

                  <h3 className="mb-2 font-[family-name:var(--font-cormorant)] text-xl font-bold leading-snug text-[#102c4c] sm:text-[22px]">
                    {pillar.title}
                  </h3>

                  <p className="font-[family-name:var(--font-lato)] text-xs leading-relaxed text-[#344b5f] sm:text-[13px]">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
