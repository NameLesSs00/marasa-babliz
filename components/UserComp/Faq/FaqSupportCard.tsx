"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { Dictionary } from "@/features/i18n/i18nConfig";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FaqSupportCardProps {
  dict: Dictionary["faq"]["support"];
  locale: string;
}

export default function FaqSupportCard({ dict, locale }: FaqSupportCardProps) {
  const reduced = useReducedMotion();

  const supportCardVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: reduced ? 0.15 : 0.5,
      ease: EASE,
    },
  };

  return (
    <motion.div
      {...supportCardVariant}
      className="rounded-[22px] border border-[#d6e7ed] bg-[#eaf4f0] p-7 shadow-[0_12px_30px_rgba(16,44,76,0.05)] sm:p-8"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#087ea5] shadow-xs">
        <FiMail className="h-5 w-5" />
      </div>

      <p className="mb-2 flex items-center gap-2 font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#087ea5]">
        <span className="inline-block h-[3px] w-[22px] rounded-[3px] bg-[#e1f6fa]" />
        <span>{dict.eyebrow}</span>
      </p>

      <h3 className="font-[family-name:var(--font-lato)] text-[24px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#102c4c]">
        {dict.heading}
      </h3>

      <p className="mt-3 font-[family-name:var(--font-lato)] text-[15px] leading-[1.65] text-[#4c6577]">
        {dict.description}
      </p>

      <Link
        href={`/${locale}/get-in-touch`}
        className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#e1f6fa] px-6 py-3 font-[family-name:var(--font-lato)] text-[15px] font-bold text-[#122e43] transition hover:brightness-95"
      >
        <span>{dict.contactButton}</span>
        <FiArrowRight className="h-4 w-4" />
      </Link>
    </motion.div>
  );
}
