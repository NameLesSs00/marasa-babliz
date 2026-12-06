"use client";

import { useMemo } from "react";
import TripTypeCard from "./TripTypeCard";
import ExperiencesHero from "./ExperiencesHero";
import { useTripTypesQuery } from "@/features/tripTypes/useTripTypes";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

export default function TripTypesPage() {
  const { locale, dictionary: dict } = useLocale();

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const {
    data: tripTypes = [],
    isLoading,
    isError,
    refetch,
  } = useTripTypesQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  return (
    <div className="min-h-screen w-full bg-[#f1fafb]">
      <ExperiencesHero />
      <section
        id="experiences-list"
        className="px-5 pt-10 pb-16 sm:px-8 sm:pt-12 sm:pb-20 lg:px-12 lg:pt-14 lg:pb-24"
      >
        <div className="mx-auto max-w-[1240px]">
          {isLoading && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div
                  key={idx}
                  className="animate-pulse overflow-hidden rounded-[24px] border border-[#d6e7ed] bg-white p-3.5 pb-6 shadow-[0_13px_35px_rgba(22,78,107,0.06)] sm:p-4 sm:pb-6"
                >
                  <div className="h-[230px] w-full rounded-[16px] bg-[#e5f6fb] sm:h-[255px]" />
                  <div className="px-2 pt-5">
                    <div className="h-6 w-2/3 rounded bg-[#dbe8ed]" />
                    <div className="mt-5 flex items-center justify-between border-t border-[#e7f1f5] pt-4">
                      <div className="h-4 w-1/2 rounded bg-[#dbe8ed]" />
                      <div className="h-10 w-10 rounded-full bg-[#f2fafd]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {isError && !isLoading && (
            <div className="mx-auto max-w-md space-y-4 rounded-3xl border border-rose-200/80 bg-white/60 p-8 py-16 text-center">
              <p className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c]">
                {dict.tripTypesPage.errorTitle}
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="cursor-pointer rounded-full bg-[#102c4c] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#0c5675] sm:text-sm"
              >
                {dict.tripTypesPage.retry}
              </button>
            </div>
          )}

          {!isLoading && !isError && tripTypes.length === 0 && (
            <div className="mx-auto max-w-md rounded-3xl border border-[#102c4c]/10 bg-white/50 p-8 py-16 text-center">
              <p className="font-[family-name:var(--font-lato)] text-base text-[#102c4c]/75">
                {dict.tripTypesPage.emptyTitle}
              </p>
            </div>
          )}

          {!isLoading && !isError && tripTypes.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {tripTypes.map((type, idx) => (
                <TripTypeCard key={type.id} tripType={type} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
