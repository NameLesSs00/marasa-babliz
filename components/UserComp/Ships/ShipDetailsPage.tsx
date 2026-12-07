"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiAlertCircle,
  FiAnchor,
  FiArrowLeft,
  FiArrowRight,
  FiChevronRight,
  FiRefreshCw,
} from "react-icons/fi";
import { useShipByIdQuery } from "@/features/ships/useShips";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { parseUuidFromSlug } from "@/shared/utils/slugify";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { resolveIconComponent } from "@/shared/utils/iconRegistry";
import {
  HOME_EASE,
  HOME_TRANSITION,
  HOME_VIEWPORT,
  homeStaggerTransition,
} from "@/shared/utils/homeMotion";
import SafeImage from "@/shared/components/SafeImage";
import ShipGallery from "./ShipGallery";

interface ShipDetailsPageProps {
  slug: string;
}

export default function ShipDetailsPage({ slug }: ShipDetailsPageProps) {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const copy = dictionary.shipsPage;
  const shipId = parseUuidFromSlug(slug) || slug;

  const {
    data: ship,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useShipByIdQuery(shipId, locale, Boolean(shipId));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f7fcfd] py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="h-6 w-48 animate-pulse rounded bg-[#d6eaf0]" />
          <div className="h-[360px] w-full animate-pulse rounded-[24px] bg-[#d6eaf0] sm:h-[480px]" />
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="space-y-4">
              <div className="h-10 w-2/3 animate-pulse rounded bg-[#d6eaf0]" />
              <div className="h-24 w-full animate-pulse rounded bg-[#d6eaf0]" />
            </div>
            <div className="h-56 animate-pulse rounded-[24px] bg-[#d6eaf0]" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !ship) {
    return (
      <div className="min-h-screen bg-[#f7fcfd] px-4 py-20 font-[family-name:var(--font-lato)]">
        <div className="mx-auto max-w-xl rounded-[24px] border border-[#d6eaf0] bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <FiAlertCircle aria-hidden="true" className="h-6 w-6" />
          </span>
          <h1 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#102c4c]">
            {copy.errorTitle}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4c6577]">
            {copy.errorDescription}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#102c4c] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#087ea5]"
            >
              <FiRefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
              <span>{isFetching ? copy.retrying : copy.retry}</span>
            </button>
            <Link
              href={`/${locale}/ships`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d6eaf0] px-5 py-2.5 text-sm font-bold text-[#102c4c] transition hover:border-[#087ea5] hover:bg-[#e1f6fa]/40"
            >
              <FiArrowLeft className="h-4 w-4" />
              <span>Back to all ships</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const images = [...(ship.images || [])].sort((a, b) => a.order - b.order);
  const facilities = [...(ship.facilities || [])].sort((a, b) => a.order - b.order);
  const heroBgSrc =
    resolveApiImageUrl(images[0]?.imageUrl) || "/ships/ilona-port-ghalib.jpg";

  return (
    <div className="min-h-screen bg-[#f7fcfd] text-[#102c4c] font-[family-name:var(--font-lato)]">
      {/* Ocean Hero Header with Ship Backdrop */}
      <section className="relative overflow-hidden bg-[#102c4c] py-12 text-white sm:py-16">
        <SafeImage
          src={heroBgSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
          unoptimized
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#102c4c]/95 via-[#102c4c]/75 to-[#102c4c]/35"
        />
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
          animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          transition={HOME_TRANSITION}
          className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8"
        >
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/75"
          >
            <Link href={`/${locale}`} className="transition-colors hover:text-white">
              {dictionary.common.home}
            </Link>
            <FiChevronRight className="text-white/50 shrink-0" />
            <Link href={`/${locale}/ships`} className="transition-colors hover:text-white">
              Ships
            </Link>
            <FiChevronRight className="text-white/50 shrink-0" />
            <span className="font-semibold text-white">{ship.name}</span>
          </nav>

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e1f6fa]">
            {copy.heroEyebrow}
          </p>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {ship.name}
          </h1>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ShipGallery shipName={ship.name} images={images} copy={copy} />

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
            <div className="space-y-8">
              {ship.description && (
                <motion.div
                  initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
                  animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                  transition={HOME_TRANSITION}
                  className="rounded-[24px] border border-[#d6eaf0] bg-white p-6 shadow-xs sm:p-8"
                >
                  <h2 className="mb-3 font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c] sm:text-3xl">
                    About this vessel
                  </h2>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-[#4c6577] sm:text-base">
                    {ship.description}
                  </p>
                </motion.div>
              )}

              {facilities.length > 0 && (
                <motion.div
                  initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
                  animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                  transition={HOME_TRANSITION}
                  className="rounded-[24px] border border-[#d6eaf0] bg-white p-6 shadow-xs sm:p-8"
                >
                  <h2 className="mb-5 font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c] sm:text-3xl">
                    {copy.featuresHeading}
                  </h2>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {facilities.map((facility, idx) => {
                      const Icon = resolveIconComponent(facility.icon);
                      const values = (facility.values || [])
                        .map((v) => v.trim())
                        .filter(Boolean);
                      const facilityName = facility.name.trim();
                      const detailValues = values
                        .map((v) =>
                          facilityName &&
                          v.toLowerCase().startsWith(facilityName.toLowerCase())
                            ? v.slice(facilityName.length).replace(/^[\s:—-]+/, "")
                            : v
                        )
                        .filter(Boolean);

                      return (
                        <motion.li
                          key={facility.id}
                          initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
                          animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                          transition={homeStaggerTransition(idx, 0.05)}
                          className="flex min-w-0 items-start gap-3 rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-4 text-sm text-[#102c4c]"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#087ea5] shadow-2xs">
                            <Icon aria-hidden="true" className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-bold text-[#102c4c]">
                              {facilityName || detailValues.join(" · ")}
                            </p>
                            {facilityName && detailValues.length > 0 && (
                              <p className="mt-0.5 text-xs leading-relaxed text-[#4c6577]">
                                {detailValues.join(" · ")}
                              </p>
                            )}
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </div>

            {/* Sticky Inquiry Sidebar */}
            <motion.aside
              initial={shouldReduce ? undefined : { opacity: 0, y: 18 }}
              animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: HOME_EASE }}
              className="rounded-[24px] border border-[#d6eaf0] bg-white p-7 shadow-xs lg:sticky lg:top-28 sm:p-8"
            >
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e1f6fa] text-[#087ea5]">
                <FiAnchor className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c] sm:text-3xl">
                {copy.ctaHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4c6577]">
                {copy.ctaDescription}
              </p>

              <div className="mt-6 space-y-3">
                <motion.div
                  whileHover={shouldReduce ? undefined : { scale: 1.02 }}
                  whileTap={shouldReduce ? undefined : { scale: 0.98 }}
                >
                  <Link
                    href={`/${locale}/get-in-touch`}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#102c4c] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#087ea5]"
                  >
                    <span>{copy.cta}</span>
                    <FiArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
                <Link
                  href={`/${locale}/ships`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#d6eaf0] bg-[#f7fcfd] px-5 py-2.5 text-sm font-bold text-[#102c4c] transition hover:border-[#087ea5] hover:bg-[#e1f6fa]/40"
                >
                  <FiArrowLeft className="h-4 w-4 text-[#087ea5]" />
                  <span>Back to all ships</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </div>
  );
}
