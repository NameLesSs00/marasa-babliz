"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { FiCheckCircle, FiHeadphones, FiMessageSquare } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.18,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: BRAND_EASE,
    },
  },
};

export default function BookingNextStepsTimeline() {
  const { dictionary: dict } = useLocale();
  const shouldReduce = useReducedMotion();
  const t = dict.bookingSuccess.timeline;

  const steps = [
    {
      number: "01",
      icon: FiCheckCircle,
      title: t.step1Title,
      description: t.step1Desc,
    },
    {
      number: "02",
      icon: FiMessageSquare,
      title: t.step2Title,
      description: t.step2Desc,
    },
    {
      number: "03",
      icon: FiHeadphones,
      title: t.step3Title,
      description: t.step3Desc,
    },
  ];

  return (
    <div className="space-y-6 rounded-3xl border border-[#d6eaf0] bg-white p-6 font-[family-name:var(--font-lato)] shadow-xs sm:p-8">
      <div className="space-y-1">
        <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#087ea5]">
          {t.eyebrow}
        </span>
        <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c] sm:text-3xl">
          {t.title}
        </h3>
      </div>

      <motion.div
        variants={shouldReduce ? undefined : containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {steps.map((step) => {
          const IconComp = step.icon;
          return (
            <motion.div
              key={step.number}
              variants={shouldReduce ? undefined : itemVariants}
              className="space-y-3 rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-5 transition-colors hover:border-[#087ea5]/50"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102c4c] text-[#e1f6fa] shadow-2xs">
                  <IconComp className="h-4 w-4" />
                </div>
                <span className="font-mono text-lg font-bold text-[#087ea5]/40">
                  {step.number}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#102c4c]">
                  {step.title}
                </h4>
                <p className="text-xs leading-relaxed text-[#4c6577]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
