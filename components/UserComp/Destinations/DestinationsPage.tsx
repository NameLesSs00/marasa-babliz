"use client";

import { useMemo } from "react";
import DestinationCard from "./DestinationCard";
import DiveSitesHero from "./DiveSitesHero";
import { useDestinationsQuery } from "@/features/destinations/useDestinations";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

export default function DestinationsPage() {
  const { locale, dictionary: dict } = useLocale();
  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const {
    data: destinations = [],
    isLoading,
    isError,
    refetch,
  } = useDestinationsQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  return (
    <div className="min-h-screen w-full bg-[#f1fafb]">
      <DiveSitesHero />

      <section
        id="dive-sites-list"
        className="px-[18px] py-12 sm:px-8 sm:py-16 xl:px-14 xl:py-20"
      >
        <div className="mx-auto max-w-[1240px]">
          {isLoading && (
            <div
              role="status"
              aria-label={dict.destinations.states.loading}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
            >
              {Array.from({ length: 6 }, (_, idx) => (
                <div
                  key={idx}
                  aria-hidden="true"
                  className="aspect-[4/3] w-full animate-pulse rounded-[24px] bg-[#dce7e7]"
                />
              ))}
            </div>
          )}

          {isError && !isLoading && destinations.length === 0 && (
            <div
              role="alert"
              className="mx-auto max-w-lg rounded-[24px] border border-[#d6e3e5] bg-white/80 px-6 py-12 text-center shadow-sm sm:px-10"
            >
              <p className="font-[family-name:var(--font-lato)] text-lg text-[#102c4c]">
                {dict.destinations.states.error}
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#087ea5] px-6 py-3 font-[family-name:var(--font-lato)] text-sm font-bold text-white transition-colors hover:bg-[#076b8b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087ea5]"
              >
                {dict.destinations.states.retry}
              </button>
            </div>
          )}

          {!isLoading && !isError && destinations.length === 0 && (
            <div
              role="status"
              className="rounded-[24px] border border-[#d6e3e5] bg-white/70 px-6 py-12 text-center"
            >
              <p className="font-[family-name:var(--font-lato)] text-base text-[#51697c] sm:text-lg">
                {dict.destinations.states.empty}
              </p>
            </div>
          )}

          {!isLoading && !isError && destinations.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {destinations.map((dest, index) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
