"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { IoCompassOutline } from "react-icons/io5";
import { LuWaves } from "react-icons/lu";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useDestinationsQuery } from "@/features/destinations/useDestinations";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function TopDestinationsSection() {
  const { locale, dictionary: dict } = useLocale();
  const reduced = useReducedMotion();

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: destinations = [], isLoading } = useDestinationsQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  const displayDestinations = destinations.slice(0, 4);
  const isBento = displayDestinations.length === 4;

  const destDict = dict.homePage?.topDestinations as {
    eyebrow?: string;
    heading?: string;
    subtitle?: string;
    viewAll?: string;
    noDestinations?: string;
    trip?: string;
    trips?: string;
  };

  const t = {
    eyebrow: destDict?.eyebrow || "Dive sites",
    heading: destDict?.heading || "The Red Sea is calling.",
    subtitle:
      destDict?.subtitle ||
      "Explore the places that make Marsa Alam special. Each site offers a different encounter with the Red Sea.",
    viewAll: destDict?.viewAll || "Explore related trips",
    noDestinations:
      destDict?.noDestinations || "No destinations available at the moment.",
    trip: destDict?.trip || "Trip",
    trips: destDict?.trips || "Trips",
  };

  return (
    <section
      id="destinations"
      className="relative w-full overflow-hidden bg-[#fff6e8] pt-20 pb-16 sm:py-[100px]"
    >
      {/* Top Wave Divider */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-px left-0 h-[36px] w-full sm:h-[64px]"
      >
        <path
          d="M0 56 C180 100 320 10 520 52 C720 94 900 12 1120 54 C1280 84 1380 38 1440 24 L1440 0 L0 0 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Subtle Offset Corner Watermarks */}
      <IoCompassOutline
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-4 z-0 h-28 w-28 rotate-12 select-none text-[#087da5]/18 sm:top-8 sm:right-10 sm:h-36 sm:w-36"
      />
      <LuWaves
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute -bottom-6 -left-6 z-0 h-40 w-40 -rotate-12 select-none text-[#1692a4]/14 sm:bottom-2 sm:left-6 sm:h-52 sm:w-52"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
        {/* Section Header */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-8 flex flex-col justify-between gap-6 sm:mb-11 sm:flex-row sm:items-end"
        >
          <div className="max-w-[760px]">
            <p className="mb-[15px] flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#087fa5]">
              <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#ff9c20]" />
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
            href={`/${locale}/destinations`}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-3 self-start rounded-full border border-[#b5d5e0] bg-white/50 px-6 py-3 font-[family-name:var(--font-lato)] text-[15px] font-bold text-[#076b8b] transition hover:bg-white sm:self-auto"
          >
            <span>{t.viewAll}</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-[1.15fr_0.9fr_0.9fr] lg:grid-rows-[280px_250px]">
            <div className="col-span-2 h-[260px] animate-pulse rounded-[22px] bg-[#e9dfce] sm:h-auto lg:col-span-1 lg:row-span-2" />
            <div className="h-[180px] animate-pulse rounded-[22px] bg-[#e9dfce] sm:h-auto" />
            <div className="h-[180px] animate-pulse rounded-[22px] bg-[#e9dfce] sm:h-auto" />
            <div className="col-span-2 h-[200px] animate-pulse rounded-[22px] bg-[#e9dfce] sm:h-auto" />
          </div>
        )}

        {/* Empty State */}
        {!isLoading && displayDestinations.length === 0 && (
          <div className="rounded-[22px] border border-[#dbe8ed] bg-white/70 px-6 py-12 text-center">
            <p className="font-[family-name:var(--font-lato)] text-base text-[#51697c]">
              {t.noDestinations}
            </p>
          </div>
        )}

        {/* Destinations Bento Grid */}
        {!isLoading && displayDestinations.length > 0 && (
          <div
            className={
              isBento
                ? "grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-[1.15fr_0.9fr_0.9fr] lg:grid-rows-[280px_250px]"
                : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            }
          >
            {displayDestinations.map((dest, index) => {
              const imageSrc = dest.imageUrl
                ? resolveApiImageUrl(dest.imageUrl)
                : "";

              const spanClass = isBento
                ? index === 0
                  ? "col-span-2 h-[260px] sm:h-[300px] lg:col-span-1 lg:row-span-2 lg:h-full"
                  : index === 3
                    ? "col-span-2 h-[200px] sm:h-[240px] lg:h-full"
                    : "h-[180px] sm:h-[220px] lg:h-full"
                : "h-[260px]";

              const isFeaturedFirst = isBento && index === 0;

              return (
                <motion.div
                  key={dest.id}
                  initial={reduced ? undefined : { opacity: 0, y: 20 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: reduced ? 0.1 : 0.45,
                    delay: reduced ? 0 : index * 0.08,
                    ease: EASE,
                  }}
                  className={spanClass}
                >
                  <Link
                    href={`/${locale}/trips?dest=${dest.id}`}
                    className="group relative isolate block h-full w-full overflow-hidden rounded-[22px] bg-[#073f64] text-white"
                  >
                    <SafeImage
                      src={imageSrc}
                      alt={dest.name}
                      fill
                      sizes={
                        isFeaturedFirst
                          ? "(max-width: 1024px) 100vw, 40vw"
                          : "(max-width: 640px) 50vw, 33vw"
                      }
                      className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                        isFeaturedFirst ? "object-[64%_center]" : "object-center"
                      }`}
                      placeholderVariant="dark"
                      placeholderClassName="bg-[#073f64]"
                    />

                    {/* Bottom Gradient Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(0deg, #052641da 0%, transparent 63%)",
                      }}
                    />

                    {/* Bottom Content */}
                    <div className="absolute right-3 bottom-4 left-3.5 z-10 flex items-end justify-between gap-2.5 sm:right-6 sm:bottom-6 sm:left-6">
                      <div>
                        {dest.tripsCount !== undefined && (
                          <small className="mb-1 block font-[family-name:var(--font-lato)] text-[12px] text-[#e2f6ff]">
                            {dest.tripsCount}{" "}
                            {dest.tripsCount === 1 ? t.trip : t.trips}
                          </small>
                        )}
                        <h3
                          className={`font-[family-name:var(--font-lato)] font-bold leading-[1.12] tracking-[-0.04em] text-white ${
                            isFeaturedFirst
                              ? "text-[26px] sm:text-[34px]"
                              : "text-[20px] sm:text-[28px]"
                          }`}
                        >
                          {dest.name}
                        </h3>
                      </div>

                      <span
                        className={`grid shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
                          isFeaturedFirst
                            ? "h-8 w-8 bg-[#ffb341] text-[#153749] sm:h-[46px] sm:w-[46px]"
                            : "h-8 w-8 bg-white text-[#0d6487] sm:h-[46px] sm:w-[46px]"
                        }`}
                      >
                        <FiArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
