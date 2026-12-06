"use client";

import Link from "next/link";
import {
  FiAlertCircle,
  FiAnchor,
  FiArrowLeft,
  FiArrowRight,
  FiRefreshCw,
} from "react-icons/fi";
import { useShipByIdQuery } from "@/features/ships/useShips";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { parseUuidFromSlug } from "@/shared/utils/slugify";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { resolveIconComponent } from "@/shared/utils/iconRegistry";
import SafeImage from "@/shared/components/SafeImage";
import ShipGallery from "./ShipGallery";

interface ShipDetailsPageProps {
  slug: string;
}

export default function ShipDetailsPage({ slug }: ShipDetailsPageProps) {
  const { locale, dictionary } = useLocale();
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
      <div className="min-h-screen bg-[#fff6e8] py-12 sm:py-16">
        <div className="mx-auto w-[calc(100%-36px)] max-w-[1240px] space-y-6 md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
          <div className="h-6 w-48 animate-pulse rounded bg-[#e9dfce]" />
          <div className="h-[360px] w-full animate-pulse rounded-[24px] bg-[#e9dfce] sm:h-[480px]" />
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="space-y-4">
              <div className="h-10 w-2/3 animate-pulse rounded bg-[#e9dfce]" />
              <div className="h-24 w-full animate-pulse rounded bg-[#e9dfce]" />
            </div>
            <div className="h-56 animate-pulse rounded-[24px] bg-[#e9dfce]" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !ship) {
    return (
      <div className="min-h-screen bg-[#fff6e8] px-4 py-20">
        <div className="mx-auto max-w-xl rounded-[24px] border border-[#dbe8ed] bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <FiAlertCircle aria-hidden="true" className="h-6 w-6" />
          </span>
          <h1 className="font-[family-name:var(--font-lato)] text-2xl font-bold text-[#102c4c]">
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
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#087da5] px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-95"
            >
              <FiRefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
              <span>{isFetching ? copy.retrying : copy.retry}</span>
            </button>
            <Link
              href={`/${locale}/ships`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#b5d5e0] px-5 py-2.5 text-sm font-bold text-[#076b8b] transition hover:bg-[#e6f9fb]"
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
    <div className="min-h-screen bg-[#fff6e8] text-[#102c4c]">
      {/* Ocean Header with Ship Backdrop */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_85%_10%,#115c78_0%,#07344f_65%,#062b46_100%)] py-12 text-white sm:py-16">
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
          className="absolute inset-0 bg-gradient-to-r from-[#062b46]/95 via-[#07344f]/80 to-[#07344f]/45"
        />
        <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#b5e8e4]"
          >
            <Link href={`/${locale}`} className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <Link href={`/${locale}/ships`} className="hover:underline">
              Ships
            </Link>
            <span>/</span>
            <span className="text-white">{ship.name}</span>
          </nav>

          <p className="mb-3 flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#b5e8e4]">
            <span className="inline-block h-[3px] w-[24px] rounded-[3px] bg-[#ff9c20]" />
            <span>{copy.heroEyebrow}</span>
          </p>
          <h1 className="font-[family-name:var(--font-lato)] text-[34px] font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-[48px] lg:text-[56px]">
            {ship.name}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
          {/* Gallery */}
          <ShipGallery shipName={ship.name} images={images} copy={copy} />

          {/* Two-Column Details + Inquiry Sidebar */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
            <div className="space-y-8">
              {ship.description && (
                <div className="rounded-[24px] border border-[#d6e7ed] bg-white p-6 shadow-xs sm:p-8">
                  <h2 className="mb-3 font-[family-name:var(--font-lato)] text-2xl font-extrabold tracking-[-0.03em] text-[#102c4c]">
                    About this vessel
                  </h2>
                  <p className="whitespace-pre-line font-[family-name:var(--font-lato)] text-[15px] leading-[1.7] text-[#4c6577] sm:text-base">
                    {ship.description}
                  </p>
                </div>
              )}

              {facilities.length > 0 && (
                <div className="rounded-[24px] border border-[#d6e7ed] bg-white p-6 shadow-xs sm:p-8">
                  <h2 className="mb-5 font-[family-name:var(--font-lato)] text-2xl font-extrabold tracking-[-0.03em] text-[#102c4c]">
                    {copy.featuresHeading}
                  </h2>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {facilities.map((facility) => {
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
                        <li
                          key={facility.id}
                          className="flex min-w-0 items-start gap-3 rounded-2xl border border-[#e7f1f5] bg-[#f4fbfc] p-4 text-sm text-[#102c4c]"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#087da5] shadow-2xs">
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
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {/* Sticky Inquiry Sidebar */}
            <aside className="rounded-[24px] border border-[#d6e7ed] bg-[#eaf4f0] p-7 shadow-xs lg:sticky lg:top-28 sm:p-8">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#087da5] shadow-2xs">
                <FiAnchor className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-[family-name:var(--font-lato)] text-[22px] font-extrabold tracking-[-0.03em] text-[#102c4c]">
                {copy.ctaHeading}
              </h2>
              <p className="mt-2 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#4c6577]">
                {copy.ctaDescription}
              </p>

              <div className="mt-6 space-y-3">
                <Link
                  href={`/${locale}/get-in-touch`}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#ffad3d] px-6 py-3 font-[family-name:var(--font-lato)] text-[15px] font-bold text-[#122e43] transition hover:brightness-95"
                >
                  <span>{copy.cta}</span>
                  <FiArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/${locale}/ships`}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#b5d5e0] bg-white/70 px-5 py-2.5 font-[family-name:var(--font-lato)] text-sm font-bold text-[#076b8b] transition hover:bg-white"
                >
                  <FiArrowLeft className="h-4 w-4" />
                  <span>Back to all ships</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
