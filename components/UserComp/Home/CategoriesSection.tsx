"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { TbScubaMask } from "react-icons/tb";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useTripTypesQuery } from "@/features/tripTypes/useTripTypes";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { HOME_VIEWPORT, homeStaggerTransition } from "@/shared/utils/homeMotion";
import HomeCategoryCard from "./HomeCategoryCard";

const EASING = [0.22, 1, 0.36, 1] as const;

export default function CategoriesSection() {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const x = useMotionValue(0);
  const [maxDrag, setMaxDrag] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: rawTripTypes = [], isLoading } = useTripTypesQuery({
    PageSize: 6,
    language: backendLanguage,
  });

  const tripTypes = useMemo(() => rawTripTypes.slice(0, 6), [rawTripTypes]);

  const syncNavState = useCallback((currentX: number, limit: number) => {
    setCanPrev(currentX < -2);
    setCanNext(limit > 2 && currentX > -limit + 2);
  }, []);

  useMotionValueEvent(x, "change", (latest) => {
    syncNavState(latest, maxDrag);
  });

  useEffect(() => {
    const updateBounds = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxDrag(nextMax);
      if (x.get() < -nextMax) {
        x.set(-nextMax);
      }
      syncNavState(x.get(), nextMax);
    };

    updateBounds();
    const observer = new ResizeObserver(updateBounds);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [tripTypes.length, syncNavState, x]);

  const handleSlide = (direction: "prev" | "next") => {
    const viewportWidth = viewportRef.current?.clientWidth ?? 320;
    const step = Math.max(280, Math.round(viewportWidth * 0.65));
    const current = x.get();
    const target =
      direction === "next"
        ? Math.max(-maxDrag, current - step)
        : Math.min(0, current + step);

    animate(x, target, {
      duration: shouldReduceMotion ? 0 : 0.45,
      ease: EASING,
    });
  };

  const catDict = dict.homePage.categories as {
    eyebrow?: string;
    heading?: string;
    subtitle?: string;
    viewAll?: string;
    exploreTrips?: string;
    emptyTitle?: string;
  };

  const t = {
    eyebrow: catDict?.eyebrow || "Our experiences",
    heading: catDict?.heading || "Explore your way.",
    subtitle:
      catDict?.subtitle ||
      "Discover the Red Sea and beyond through experiences tailored to your pace and style.",
    viewAll: catDict?.viewAll || "View all",
    exploreTrips: catDict?.exploreTrips || "Explore",
    emptyTitle: catDict?.emptyTitle || "No trip types available at the moment.",
  };

  return (
    <section
      id="experiences"
      className="relative w-full overflow-hidden py-16 sm:py-[100px]"
      style={{
        background:
          "radial-gradient(ellipse at 95% 5%, #e6f9fb 0%, transparent 35%), #ffffff",
      }}
    >
      {/* Background Canvas Icons */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute top-4 right-4 z-0 h-14 w-14 -rotate-6 select-none text-[#087ea5]/20 sm:top-8 sm:right-12 sm:h-20 sm:w-20"
      >
        <circle cx="42" cy="24" r="4" />
        <circle cx="58" cy="14" r="2.5" />
        <circle cx="66" cy="28" r="3" />
        <path d="M14 52c10-10 20-10 30 0s20 10 30 0 20-10 32 0" />
        <path d="M10 72c11-11 22-11 33 0s22 11 33 0 22-11 34 0" />
        <path d="M16 92c10-10 20-10 30 0s20 10 30 0 20-10 30 0" />
      </svg>
      <TbScubaMask
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-6 z-0 h-24 w-24 -rotate-12 select-none text-[#087ea5]/15 sm:bottom-2 sm:left-6 sm:h-32 sm:w-32"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASING }}
          className="mb-8 flex flex-col justify-between gap-6 sm:mb-11 sm:flex-row sm:items-end"
        >
          <div className="max-w-[760px]">
            <p className="mb-[15px] flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#087ea5]">
              <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#e1f6fa]" />
              <span>{t.eyebrow}</span>
            </p>
            <h2 className="font-[family-name:var(--font-lato)] text-[35px] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#102c4c] sm:text-[42px] lg:text-[49px]">
              {t.heading}
            </h2>
            <p className="mt-[15px] max-w-[650px] font-[family-name:var(--font-lato)] text-[16px] leading-[1.65] text-[#51697c] sm:text-[17px]">
              {t.subtitle}
            </p>
          </div>

          <Link
            href={`/${locale}/experiences`}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-3 self-start rounded-full border border-[#b5d5e0] px-6 py-3 font-[family-name:var(--font-lato)] text-[15px] font-bold text-[#076b8b] transition hover:bg-[#e6f9fb]/60 sm:self-auto"
          >
            <span>{t.viewAll}</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="flex gap-6 overflow-hidden py-2">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="w-[280px] shrink-0 animate-pulse rounded-[24px] border border-[#d6e7ed] bg-white p-4 pb-6 sm:w-[330px] lg:w-[365px]"
              >
                <div className="h-[230px] w-full rounded-[16px] bg-[#e5f6fb] sm:h-[255px]" />
                <div className="mt-5 h-6 w-2/3 rounded bg-[#dbe8ed]" />
                <div className="mt-5 h-4 w-1/2 rounded bg-[#dbe8ed]" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && tripTypes.length === 0 && (
          <div className="rounded-[24px] border border-[#d6e7ed] bg-white px-6 py-12 text-center">
            <p className="font-[family-name:var(--font-lato)] text-base text-[#51697c]">
              {t.emptyTitle}
            </p>
          </div>
        )}

        {/* Draggable Horizontal Trip Types Carousel */}
        {!isLoading && tripTypes.length > 0 && (
          <div className="relative">
            {maxDrag > 0 && (
              <>
                <button
                  type="button"
                  aria-label="Previous trip types"
                  disabled={!canPrev}
                  onClick={() => handleSlide("prev")}
                  className="absolute top-1/2 -left-3 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#c9e4ed] bg-white/95 text-[#087ea5] shadow-md transition hover:border-[#087ea5] hover:bg-[#087ea5] hover:text-white disabled:pointer-events-none disabled:opacity-35 sm:grid lg:-left-5"
                >
                  <FiChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next trip types"
                  disabled={!canNext}
                  onClick={() => handleSlide("next")}
                  className="absolute top-1/2 -right-3 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#c9e4ed] bg-white/95 text-[#087ea5] shadow-md transition hover:border-[#087ea5] hover:bg-[#087ea5] hover:text-white disabled:pointer-events-none disabled:opacity-35 sm:grid lg:-right-5"
                >
                  <FiChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              ref={viewportRef}
              className="overflow-x-clip overflow-y-visible px-2 py-8 -my-5"
            >
              <motion.div
                ref={trackRef}
                style={{ x }}
                drag="x"
                dragConstraints={{ left: -maxDrag, right: 0 }}
                dragElastic={0.12}
                dragTransition={{
                  bounceStiffness: 260,
                  bounceDamping: 32,
                  power: 0.25,
                  timeConstant: 200,
                }}
                onDragStart={() => {
                  isDraggingRef.current = true;
                }}
                onDragEnd={() => {
                  window.setTimeout(() => {
                    isDraggingRef.current = false;
                  }, 60);
                }}
                className="flex w-max min-w-full cursor-grab items-stretch gap-6 select-none will-change-transform active:cursor-grabbing"
              >
                {tripTypes.map((type, index) => (
                  <motion.div
                    key={type.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={HOME_VIEWPORT}
                    transition={homeStaggerTransition(index, 0.06)}
                    className="flex shrink-0"
                  >
                    <HomeCategoryCard
                      type={type}
                      locale={locale}
                      exploreLabel={t.exploreTrips}
                      onCardClick={(e) => {
                        if (isDraggingRef.current) {
                          e.preventDefault();
                        }
                      }}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
