"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiAlertCircle,
  FiAnchor,
  FiArrowRight,
  FiRefreshCw,
} from "react-icons/fi";
import { useShipsQuery } from "@/features/ships/useShips";
import { useLocale } from "@/shared/providers/LocaleProvider";
import {
  HOME_EASE,
  HOME_TRANSITION,
  HOME_VIEWPORT,
  homeStaggerTransition,
} from "@/shared/utils/homeMotion";
import ShipCard from "./ShipCard";

const PAGE_SIZE = 100;

export default function ShipsPage() {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const copy = dictionary.shipsPage;
  const {
    data: ships = [],
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useShipsQuery({
    pageNumber: 1,
    pageSize: PAGE_SIZE,
    language: locale,
  });

  return (
    <div className="min-h-screen bg-[#f7fcfd] text-[#102c4c] font-[family-name:var(--font-lato)]">
      {/* Ocean Hero */}
      <section
        aria-labelledby="ships-page-title"
        className="relative overflow-hidden bg-[#102c4c] text-white"
      >
        <Image
          src="/ships/ilona-port-ghalib.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[10%_62%] sm:object-[center_62%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#102c4c]/95 via-[#102c4c]/75 to-[#102c4c]/35"
        />

        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 18 }}
          animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          transition={HOME_TRANSITION}
          className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-start px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[340px] lg:justify-center lg:px-8 lg:py-24"
        >
          <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#e1f6fa]">
            <FiAnchor aria-hidden="true" className="h-6 w-6" />
          </span>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#e1f6fa]">
            {copy.heroEyebrow}
          </p>
          <h1
            id="ships-page-title"
            className="max-w-3xl font-[family-name:var(--font-cormorant)] text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
          >
            {copy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {copy.intro}
          </p>
        </motion.div>
      </section>

      {/* Fleet Grid Section */}
      <section
        aria-labelledby="ships-list-heading"
        className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
          whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          viewport={HOME_VIEWPORT}
          transition={HOME_TRANSITION}
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#087ea5]">
              {copy.sectionEyebrow}
            </p>
            <h2
              id="ships-list-heading"
              className="font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight text-[#102c4c] sm:text-4xl"
            >
              {copy.sectionHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4c6577] sm:text-base">
              {copy.sectionDescription}
            </p>
          </div>
          {!isLoading && ships.length > 0 && (
            <span className="inline-flex shrink-0 items-center rounded-full border border-[#d6eaf0] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#087ea5]">
              {ships.length} {ships.length === 1 ? "Vessel" : "Vessels"}
            </span>
          )}
        </motion.div>

        {isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <span className="sr-only">{copy.loading}</span>
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[24px] border border-[#d6eaf0] bg-white p-4"
              >
                <div className="h-[235px] animate-pulse rounded-[16px] bg-[#e1f6fa]/60" />
                <div className="mt-5 space-y-3 px-2 pb-2">
                  <div className="h-6 w-2/3 animate-pulse rounded bg-[#d6eaf0]" />
                  <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                  <div className="h-4 w-4/5 animate-pulse rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="mx-auto max-w-xl rounded-[24px] border border-red-200 bg-white p-8 text-center shadow-sm sm:p-10"
          >
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <FiAlertCircle aria-hidden="true" className="h-6 w-6" />
            </span>
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c]">
              {copy.errorTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4c6577]">
              {copy.errorDescription}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#102c4c] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#087ea5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiRefreshCw
                aria-hidden="true"
                className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
              />
              {isFetching ? copy.retrying : copy.retry}
            </button>
          </div>
        ) : ships.length > 0 ? (
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ships.map((ship, index) => (
              <motion.div
                key={ship.id}
                initial={shouldReduce ? undefined : { opacity: 0, y: 18 }}
                animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                transition={homeStaggerTransition(index, 0.07)}
                className="flex w-full min-w-0"
              >
                <ShipCard
                  ship={ship}
                  locale={locale}
                  copy={copy}
                  priority={index < 3}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-[24px] border border-[#d6eaf0] bg-white p-8 text-center shadow-sm sm:p-10">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e1f6fa] text-[#087ea5]">
              <FiAnchor aria-hidden="true" className="h-6 w-6" />
            </span>
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c]">
              {copy.emptyTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4c6577]">
              {copy.emptyDescription}
            </p>
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 18 }}
          whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          viewport={HOME_VIEWPORT}
          transition={{ duration: 0.5, ease: HOME_EASE }}
          className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 rounded-[28px] border border-[#d6eaf0] bg-[#e1f6fa]/60 p-6 sm:p-9 lg:flex-row lg:items-center lg:p-10"
        >
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#087ea5]">
              {copy.ctaEyebrow}
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#102c4c] sm:text-4xl">
              {copy.ctaHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4c6577] sm:text-base">
              {copy.ctaDescription}
            </p>
          </div>
          <motion.div
            whileHover={shouldReduce ? undefined : { scale: 1.03 }}
            whileTap={shouldReduce ? undefined : { scale: 0.97 }}
            className="shrink-0"
          >
            <Link
              href={`/${locale}/get-in-touch`}
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-[#102c4c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#087ea5]"
            >
              <span>{copy.cta}</span>
              <FiArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
