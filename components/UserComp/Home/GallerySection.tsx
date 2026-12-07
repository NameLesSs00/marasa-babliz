"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { GiSeaTurtle } from "react-icons/gi";
import { TbScubaMask } from "react-icons/tb";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useGalleryImagesQuery } from "@/features/gallery/useGallery";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import GalleryLightbox from "./GalleryLightbox";
import GalleryPhotoCard, { GalleryPhoto } from "./GalleryPhotoCard";

const EASE = [0.22, 1, 0.36, 1] as const;
const MAX_GALLERY_PHOTOS = 4;

export default function GallerySection() {
  const { locale, dictionary } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { data: images = [], isLoading, isError, refetch } = useGalleryImagesQuery();

  const photos = useMemo<GalleryPhoto[]>(() => {
    const available = images.flatMap((image) => {
      const src = resolveApiImageUrl(image.imageUrl);
      return src ? [{ ...image, src }] : [];
    });
    const featured = available.filter((image) => image.isFeatured);
    return (featured.length > 0 ? featured : available).slice(
      0,
      MAX_GALLERY_PHOTOS
    );
  }, [images]);

  const copy = dictionary.homePage.gallery;

  return (
    <section
      id="gallery"
      aria-busy={isLoading}
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_85%_10%,#115c78_0%,#07344f_65%,#062b46_100%)] pt-[120px] pb-[112px] text-white"
      style={{ fontFamily: '"Segoe UI", Arial, sans-serif', lineHeight: 1.65 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="absolute -top-px left-0 h-[36px] w-full sm:h-[64px]"
        >
          <path
            d="M0 56 C180 100 320 10 520 52 C720 94 900 12 1120 54 C1280 84 1380 38 1440 24 L1440 0 L0 0 Z"
            fill="#f4fbfc"
          />
        </svg>
        <TbScubaMask className="absolute top-14 -right-6 h-16 w-16 rotate-12 text-[#a6e3e7]/12 sm:top-20 sm:right-6 sm:h-24 sm:w-24" />
        <GiSeaTurtle className="absolute -bottom-6 -left-6 h-24 w-24 -rotate-12 text-[#a6e3e7]/12 sm:bottom-4 sm:left-4 sm:h-32 sm:w-32" />
        <TbScubaMask className="absolute right-[28%] bottom-[14%] hidden h-20 w-20 -rotate-12 text-[#a6e3e7]/10 xl:block" />
      </div>

      <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-[30px] flex flex-col gap-5 min-[801px]:mb-[44px] min-[801px]:flex-row min-[801px]:items-end min-[801px]:justify-between"
        >
          <div className="max-w-[760px]">
            <p className="mb-[15px] flex items-center gap-[10px] text-xs font-extrabold uppercase tracking-[0.15em] text-[#8de4ed]">
              <span className="inline-block h-[2px] w-6 rounded-[3px] bg-[#e1f6fa]" />
              <span>{copy.eyebrow}</span>
            </p>
            <h2
              className="text-[35px] font-extrabold leading-[1.12] tracking-[-0.045em] text-white min-[651px]:text-[49px]"
              style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
            >
              {copy.heading}
            </h2>
            <p className="mt-[15px] max-w-[650px] text-[16px] leading-[1.65] text-[#bfd5d8] min-[801px]:text-[17px]">
              {copy.description}
            </p>
          </div>

          <button
            type="button"
            disabled={photos.length === 0}
            onClick={() => setActiveIndex(0)}
            className="mt-5 inline-flex min-h-[54px] shrink-0 items-center justify-center gap-[14px] self-start rounded-lg border border-[#88afb6] px-[23px] py-[13px] text-[15px] font-bold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50 min-[801px]:mt-0 min-[801px]:self-auto"
          >
            <span>{copy.exploreGallery}</span>
            <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </motion.div>

        {isLoading && <GallerySkeleton label={copy.loading} />}

        {!isLoading && isError && (
          <div
            role="alert"
            className="rounded-2xl border border-white/15 bg-black/10 px-6 py-10 text-center"
          >
            <p className="text-sm text-[#d3e2e4]">
              {copy.error}
            </p>
            <button
              type="button"
              onClick={() => {
                void refetch();
              }}
              className="mt-4 inline-flex min-h-10 items-center justify-center rounded-lg border border-white/40 px-5 py-2 text-sm font-bold text-white transition hover:bg-white/10"
            >
              {copy.retry}
            </button>
          </div>
        )}

        {!isLoading && !isError && photos.length === 0 && (
          <p className="rounded-2xl border border-white/15 bg-black/10 px-6 py-10 text-center text-sm text-[#d3e2e4]">
            {copy.empty}
          </p>
        )}

        {!isLoading && !isError && photos.length > 0 && (
          <>
            <div className="grid items-center gap-[25px] min-[651px]:grid-cols-[1.15fr_0.85fr] min-[651px]:gap-8">
              <GalleryPhotoCard
                photo={photos[0]}
                index={0}
                label={copy.openPhoto}
                variant="feature"
                caption={copy.featuredCardTitle}
                kicker={copy.featuredCardEyebrow}
                className="min-[651px]:rotate-[-1.5deg]"
                sizes="(max-width: 650px) 100vw, 58vw"
                onClick={() => setActiveIndex(0)}
                shouldReduceMotion={shouldReduceMotion}
              />

              {photos.length > 1 && (
                <div className="grid grid-cols-2 gap-4">
                  {photos.slice(1).map((photo, index) => {
                    const photoIndex = index + 1;
                    return (
                      <GalleryPhotoCard
                        key={photo.id}
                        photo={photo}
                        index={photoIndex}
                        label={copy.openPhoto}
                        variant={photoIndex === 1 ? "wide" : "standard"}
                        caption={copy.photoCaptions[index] ?? copy.collection}
                        className={
                          photoIndex === 1
                            ? "col-span-2 min-[651px]:rotate-[1.7deg]"
                            : photoIndex === 2
                              ? "min-[651px]:-rotate-[2.5deg]"
                              : "min-[651px]:rotate-[2.5deg]"
                        }
                        sizes="(max-width: 650px) 50vw, 35vw"
                        onClick={() => setActiveIndex(photoIndex)}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-[25px] flex flex-col gap-3 border-t border-white/20 pt-5 text-[13px] text-[#b5cdd0] min-[651px]:mt-[42px] min-[801px]:flex-row min-[801px]:items-center min-[801px]:justify-between">
                <span className="text-[13px] font-bold uppercase tracking-[0.14em]">
                {copy.collection}
              </span>
              <Link
                href={`/${locale}/trips`}
                className="inline-flex min-h-10 items-center gap-2 self-start font-bold text-[#c4e9e5] transition hover:text-white sm:self-auto"
              >
                <span>{copy.tripCta}</span>
                <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}
      </div>

      {activeIndex !== null && photos.length > 0 && (
        <GalleryLightbox
          images={photos}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
          labels={{
            photo: copy.photoLabel,
            viewer: copy.viewer,
            close: copy.closeViewer,
            previous: copy.previousPhoto,
            next: copy.nextPhoto,
          }}
        />
      )}
    </section>
  );
}

function GallerySkeleton({ label }: { label: string }) {
  return (
    <>
      <span role="status" className="sr-only">
        {label}
      </span>
      <div
        aria-hidden="true"
        className="grid items-center gap-[25px] min-[651px]:grid-cols-[1.15fr_0.85fr] min-[651px]:gap-8"
      >
        <div className="animate-pulse rounded-lg bg-[#f7fcfd]/15 p-[11px]">
          <div className="h-[300px] rounded-[3px] bg-white/10 min-[651px]:h-[380px] min-[951px]:h-[485px]" />
          <div className="h-[70px]" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className={`animate-pulse rounded-[7px] bg-[#f7fcfd]/15 p-2 ${
                item === 0 ? "col-span-2" : ""
              }`}
            >
              <div
                className={`rounded-[3px] bg-white/10 ${
                  item === 0
                    ? "h-[210px] min-[801px]:h-[244px]"
                    : "h-[150px] min-[801px]:h-[182px]"
                }`}
              />
              <div className="mt-4 h-3 w-2/3 rounded bg-white/20" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
