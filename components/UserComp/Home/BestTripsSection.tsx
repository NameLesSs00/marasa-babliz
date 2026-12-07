"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { LuAnchor, LuShell, LuWaves } from "react-icons/lu";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useTripsQuery } from "@/features/trips/useTrips";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import BestTripCard, { BestTripItemData } from "./BestTripCard";

const EASING = [0.22, 1, 0.36, 1] as const;

export default function BestTripsSection() {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const tripsDict = dict.homePage.bestTrips as {
    eyebrow?: string;
    heading?: string;
    subtitle?: string;
    allTrips?: string;
    viewMore?: string;
    noTrips?: string;
  };

  const t = {
    eyebrow: tripsDict?.eyebrow || "Featured trips",
    heading: tripsDict?.heading || "Make it an adventure.",
    subtitle:
      tripsDict?.subtitle ||
      "Browse individual trips, compare the experience and choose the right day out.",
    allTrips: tripsDict?.allTrips || "All trips",
    viewMore: tripsDict?.viewMore || "View all trips",
    noTrips: tripsDict?.noTrips || "No trips available at the moment.",
  };

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: trips = [], isLoading } = useTripsQuery({
    PageSize: 20,
    language: backendLanguage,
  });

  const filterOptions = useMemo(() => {
    const names = Array.from(
      new Set(
        trips
          .map((trip) => trip.tripTypeName?.trim())
          .filter((name): name is string => Boolean(name))
      )
    );
    return names;
  }, [trips]);

  const filteredTrips = useMemo<BestTripItemData[]>(() => {
    const matching =
      activeFilter === "all"
        ? trips
        : trips.filter((trip) => trip.tripTypeName?.trim() === activeFilter);

    return matching.slice(0, 6).map((trip) => {
      const primaryImage = trip.images.find((img) => img.isPrimary);
      const imageUrl = primaryImage?.imageUrl || trip.images[0]?.imageUrl;

      return {
        id: trip.id,
        name: trip.name,
        description: trip.description,
        location: trip.destinationInfo?.name || trip.destination || "Marsa Alam",
        adultPrice: trip.adultPrice,
        currencyName: trip.currencyName,
        categoryName: trip.categoryName,
        tripTypeName: trip.tripTypeName,
        imageUrl: imageUrl ? resolveApiImageUrl(imageUrl) : null,
        durationValue: trip.durationValue,
        durationTypeName: trip.durationTypeName,
        markerID: trip.markerID,
      };
    });
  }, [trips, activeFilter]);

  return (
    <section
      id="trips"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12"
    >
      {/* Offset Corner Background Icons */}
      <LuWaves
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute top-3 right-3 z-0 h-12 w-12 -rotate-6 select-none text-[#1692a4]/18 sm:top-4 sm:right-6 sm:h-16 sm:w-16"
      />
      <LuAnchor
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute bottom-2 left-2 z-0 h-16 w-16 -rotate-12 select-none text-[#087ea5]/14 sm:bottom-3 sm:left-4 sm:h-24 sm:w-24"
      />
      <LuShell
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute right-3 bottom-2 z-0 hidden h-14 w-14 rotate-12 select-none text-[#087ea5]/12 sm:right-6 sm:bottom-3 sm:block sm:h-20 sm:w-20"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASING }}
          className="mb-4 flex flex-col justify-between gap-4 sm:mb-5 sm:flex-row sm:items-end"
        >
          <div className="max-w-[760px]">
            <p className="mb-2 flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#087ea5]">
              <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#e1f6fa]" />
              <span>{t.eyebrow}</span>
            </p>
            <h2 className="font-[family-name:var(--font-lato)] text-[35px] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#102c4c] sm:text-[42px] lg:text-[49px]">
              {t.heading}
            </h2>
            <p className="mt-2 max-w-[650px] font-[family-name:var(--font-lato)] text-[16px] leading-[1.6] text-[#51697c] sm:text-[17px]">
              {t.subtitle}
            </p>
          </div>

          <Link
            href={`/${locale}/trips`}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-3 self-start rounded-full border border-[#b5d5e0] px-6 py-3 font-[family-name:var(--font-lato)] text-[15px] font-bold text-[#076b8b] transition hover:bg-[#e6f9fb]/60 sm:self-auto"
          >
            <span>{t.viewMore}</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Filter Pills */}
        {!isLoading && trips.length > 0 && (
          <div
            role="group"
            aria-label="Filter trips"
            className="mb-5 flex flex-wrap items-center gap-2"
          >
            <motion.button
              type="button"
              aria-pressed={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-full border px-4 py-2 font-[family-name:var(--font-lato)] text-sm font-semibold leading-none whitespace-nowrap transition ${
                activeFilter === "all"
                  ? "border-[#087ea5] bg-[#087ea5] text-white shadow-xs"
                  : "border-[#cedcdb] bg-white text-[#35545b] hover:border-[#087ea5] hover:text-[#087ea5]"
              }`}
            >
              {t.allTrips}
            </motion.button>

            {filterOptions.map((option) => (
              <motion.button
                key={option}
                type="button"
                aria-pressed={activeFilter === option}
                onClick={() => setActiveFilter(option)}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-full border px-4 py-2 font-[family-name:var(--font-lato)] text-sm font-semibold leading-none whitespace-nowrap transition ${
                  activeFilter === option
                    ? "border-[#087ea5] bg-[#087ea5] text-white shadow-xs"
                    : "border-[#cedcdb] bg-white text-[#35545b] hover:border-[#087ea5] hover:text-[#087ea5]"
                }`}
              >
                {option}
              </motion.button>
            ))}
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="animate-pulse overflow-hidden rounded-[22px] border border-[#dbe8ed] bg-white"
              >
                <div className="h-[185px] w-full bg-[#e5f6fb] sm:h-[200px]" />
                <div className="space-y-3 p-6">
                  <div className="h-4 w-1/3 rounded bg-[#dbe8ed]" />
                  <div className="h-6 w-3/4 rounded bg-[#dbe8ed]" />
                  <div className="h-4 w-full rounded bg-[#dbe8ed]" />
                  <div className="mt-4 h-10 w-full rounded-full bg-[#dbe8ed]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredTrips.length === 0 && (
          <div className="rounded-[22px] border border-[#dbe8ed] bg-[#fbfcfa] px-6 py-12 text-center">
            <p className="font-[family-name:var(--font-lato)] text-base text-[#51697c]">
              {t.noTrips}
            </p>
          </div>
        )}

        {/* Trips Grid (up to 6 trips) */}
        {!isLoading && filteredTrips.length > 0 && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASING }}
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredTrips.map((trip, index) => (
                <BestTripCard
                  key={trip.id}
                  trip={trip}
                  rawTrip={trips.find((item) => item.id === trip.id)}
                  index={index}
                  locale={locale}
                  dict={dict}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
