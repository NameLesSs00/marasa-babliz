"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiCompass, FiUsers } from "react-icons/fi";
import { LuShieldCheck } from "react-icons/lu";
import { useLocale } from "@/shared/providers/LocaleProvider";
import {
  HOME_VIEWPORT,
  homeStaggerTransition,
} from "@/shared/utils/homeMotion";

export default function TrustStripSection() {
  const { dictionary } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const trustDict = (
    dictionary.homePage as {
      trust?: {
        safety?: string;
        knowledge?: string;
        skillLevels?: string;
      };
    }
  )?.trust;

  const items = [
    {
      id: "safety",
      label: trustDict?.safety || "Safety-led experiences",
      icon: LuShieldCheck,
    },
    {
      id: "knowledge",
      label: trustDict?.knowledge || "Local Red Sea knowledge",
      icon: FiCompass,
    },
    {
      id: "skill-levels",
      label: trustDict?.skillLevels || "Adventures for different skill levels",
      icon: FiUsers,
    },
  ];

  return (
    <section
      aria-label="Key guarantees"
      className="w-full bg-[#f1fafb] text-[#102c4c]"
    >
      <div className="mx-auto grid w-[calc(100%-36px)] max-w-[1240px] grid-cols-1 gap-[13px] py-[19px] md:w-[calc(100%-56px)] sm:grid-cols-3 sm:gap-6 sm:py-[30px] xl:w-[calc(100%-112px)]">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={HOME_VIEWPORT}
              transition={homeStaggerTransition(idx, 0.08)}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              className={`flex items-center justify-start gap-3 font-[family-name:var(--font-lato)] text-sm font-semibold sm:justify-center ${
                idx > 0 ? "sm:border-l sm:border-[#dbe8ed] sm:pl-6" : ""
              }`}
            >
              <motion.span
                initial={shouldReduceMotion ? undefined : { scale: 0.9 }}
                whileInView={shouldReduceMotion ? undefined : { scale: 1 }}
                viewport={HOME_VIEWPORT}
                transition={homeStaggerTransition(idx, 0.08)}
                className="inline-flex shrink-0"
              >
                <Icon
                  aria-hidden="true"
                  className="h-[27px] w-[27px] shrink-0 text-[#0c82a8]"
                />
              </motion.span>
              <span>{item.label}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
