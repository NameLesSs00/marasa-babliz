"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import {
  HOME_EASE,
  HOME_TRANSITION,
  HOME_VIEWPORT,
} from "@/shared/utils/homeMotion";

export default function ReadyToDiscoverSection() {
  const { locale } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#09395A] py-16 sm:py-20 lg:py-24">
      <Image
        src="/home/ready-to-discover/coral-reef.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[#052A36]/75" />
      <div className="mx-auto flex w-[calc(100%-36px)] max-w-[1240px] flex-col gap-8 md:w-[calc(100%-56px)] lg:flex-row lg:items-center lg:justify-between xl:w-[calc(100%-112px)]">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={HOME_VIEWPORT}
          transition={HOME_TRANSITION}
          className="max-w-2xl"
        >
          <p className="mb-[15px] flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#b9e9e2]">
            <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#e1f6fa]" />
            <span>Your next adventure</span>
          </p>
          <h2 className="font-[family-name:var(--font-lato)] text-[35px] font-extrabold leading-[1.12] tracking-[-0.045em] text-white sm:text-[42px] lg:text-[49px]">
            Ready to discover a different world?
          </h2>
          <p className="mt-4 max-w-xl font-[family-name:var(--font-lato)] text-[16px] leading-[1.65] text-[#d0e4e3] sm:text-[17px]">
            Choose your Red Sea experience and start planning your trip.
          </p>
        </motion.div>
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          viewport={HOME_VIEWPORT}
          transition={{ duration: 0.45, delay: 0.12, ease: HOME_EASE }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          className="self-start lg:self-auto"
        >
          <Link
            href={`/${locale}/trips`}
            className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-3 rounded-full bg-[#e1f6fa] px-[25px] py-[14px] font-[family-name:var(--font-lato)] text-[15px] font-bold text-[#122e43] transition hover:brightness-95"
          >
            <span>Find your trip</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
