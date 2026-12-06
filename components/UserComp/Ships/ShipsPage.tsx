"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FiAlertCircle,
  FiAnchor,
  FiArrowRight,
  FiRefreshCw,
} from "react-icons/fi";
import { LuAnchor, LuWaves } from "react-icons/lu";
import { useShipsQuery } from "@/features/ships/useShips";
import { useLocale } from "@/shared/providers/LocaleProvider";
import ShipCard from "./ShipCard";

const PAGE_SIZE = 100;

export default function ShipsPage() {
  const { locale, dictionary } = useLocale();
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
    <div className="min-h-screen bg-[#fff6e8] text-[#102c4c]">
      {/* Ocean Hero */}
      <section
        aria-labelledby="ships-page-title"
        className="relative overflow-hidden bg-[radial-gradient(ellipse_at_85%_10%,#115c78_0%,#07344f_65%,#062b46_100%)] pt-16 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
      >
        <Image
          src="/ships/ilona-port-ghalib.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[10%_62%] opacity-35 sm:object-[center_62%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#062b46]/95 via-[#07344f]/80 to-[#07344f]/40"
        />

        <div className="relative z-10 mx-auto flex w-[calc(100%-36px)] max-w-[1240px] flex-col items-start md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
          <p className="mb-[15px] flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#b5e8e4]">
            <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#ff9c20]" />
            <span>{copy.heroEyebrow}</span>
          </p>
          <h1
            id="ships-page-title"
            className="max-w-3xl font-[family-name:var(--font-lato)] text-[38px] font-extrabold leading-[1.06] tracking-[-0.045em] text-white sm:text-[52px] lg:text-[64px]"
          >
            {copy.title}
          </h1>
          <p className="mt-5 max-w-2xl font-[family-name:var(--font-lato)] text-[16px] leading-[1.65] text-[#d0e4e3] sm:text-[18px]">
            {copy.intro}
          </p>
        </div>

        {/* Bottom Wave Divider */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-px left-0 h-[36px] w-full sm:h-[60px]"
        >
          <path
            d="M0 40 C240 96 480 0 720 44 C960 88 1200 12 1440 52 L1440 96 L0 96 Z"
            fill="#fff6e8"
          />
        </svg>
      </section>

      {/* Fleet Grid Section */}
      <section
        aria-labelledby="ships-list-heading"
        className="relative overflow-hidden py-14 sm:py-20"
      >
        <LuWaves
          aria-hidden="true"
          strokeWidth={1.25}
          className="pointer-events-none absolute top-6 -right-4 z-0 h-28 w-28 -rotate-6 select-none text-[#1692a4]/16 sm:top-10 sm:right-10 sm:h-36 sm:w-36"
        />
        <LuAnchor
          aria-hidden="true"
          strokeWidth={1.25}
          className="pointer-events-none absolute -bottom-6 -left-6 z-0 h-40 w-40 -rotate-12 select-none text-[#087da5]/12 sm:bottom-4 sm:left-6 sm:h-52 sm:w-52"
        />

        <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="mb-[15px] flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#087fa5]">
                <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#ff9c20]" />
                <span>{copy.sectionEyebrow}</span>
              </p>
              <h2
                id="ships-list-heading"
                className="font-[family-name:var(--font-lato)] text-[34px] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#102c4c] sm:text-[42px] lg:text-[48px]"
              >
                {copy.sectionHeading}
              </h2>
              <p className="mt-3 font-[family-name:var(--font-lato)] text-[16px] leading-[1.65] text-[#51697c] sm:text-[17px]">
                {copy.sectionDescription}
              </p>
            </div>
            {!isLoading && ships.length > 0 && (
              <span className="inline-flex shrink-0 items-center rounded-full border border-[#d6e7ed] bg-white px-4 py-2 font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.12em] text-[#087da5]">
                {ships.length} {ships.length === 1 ? "Vessel" : "Vessels"}
              </span>
            )}
          </div>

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
                  className="overflow-hidden rounded-[24px] border border-[#d6e7ed] bg-white p-4"
                >
                  <div className="h-[240px] animate-pulse rounded-[16px] bg-[#e5f6fb]" />
                  <div className="mt-5 space-y-3 px-2 pb-2">
                    <div className="h-6 w-2/3 animate-pulse rounded bg-[#dbe8ed]" />
                    <div className="h-4 w-full animate-pulse rounded bg-[#eef5f7]" />
                    <div className="h-4 w-4/5 animate-pulse rounded bg-[#eef5f7]" />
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
              <h3 className="font-[family-name:var(--font-lato)] text-2xl font-bold text-[#102c4c]">
                {copy.errorTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4c6577]">
                {copy.errorDescription}
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#087da5] px-6 py-2.5 text-sm font-bold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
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
                <ShipCard
                  key={ship.id}
                  ship={ship}
                  locale={locale}
                  copy={copy}
                  priority={index < 3}
                />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-[24px] border border-[#d6e7ed] bg-white p-8 text-center shadow-sm sm:p-10">
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e5f6fb] text-[#087da5]">
                <FiAnchor aria-hidden="true" className="h-6 w-6" />
              </span>
              <h3 className="font-[family-name:var(--font-lato)] text-2xl font-bold text-[#102c4c]">
                {copy.emptyTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4c6577]">
                {copy.emptyDescription}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto flex w-[calc(100%-4px)] max-w-[1240px] flex-col items-start justify-between gap-6 rounded-[24px] bg-[#09395a] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#b9e9e2]">
              <span className="inline-block h-[3px] w-[24px] rounded-[3px] bg-[#ff9c20]" />
              <span>{copy.ctaEyebrow}</span>
            </p>
            <h2 className="font-[family-name:var(--font-lato)] text-[28px] font-extrabold leading-[1.12] tracking-[-0.04em] sm:text-[36px]">
              {copy.ctaHeading}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#d0e4e3] sm:text-base">
              {copy.ctaDescription}
            </p>
          </div>
          <Link
            href={`/${locale}/get-in-touch`}
            className="inline-flex min-h-[52px] shrink-0 items-center gap-3 rounded-full bg-[#ffac31] px-6 py-3 font-[family-name:var(--font-lato)] text-[15px] font-bold text-[#122e43] transition hover:brightness-95"
          >
            <span>{copy.cta}</span>
            <FiArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
