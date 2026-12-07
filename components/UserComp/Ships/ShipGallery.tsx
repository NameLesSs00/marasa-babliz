"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import { ShipImageApiItem } from "@/models/ship";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import { HOME_EASE } from "@/shared/utils/homeMotion";
import SafeImage from "@/shared/components/SafeImage";

interface ShipGalleryProps {
  shipName: string;
  images: ShipImageApiItem[];
  copy: {
    viewPhoto: string;
    photoOf: string;
    noPhoto: string;
  };
}

export default function ShipGallery({
  shipName,
  images,
  copy,
}: ShipGalleryProps) {
  const shouldReduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activeImage = images[safeIndex];
  const hasImages = images.length > 0;

  useModalDismiss({
    isOpen: isLightboxOpen,
    onClose: () => setIsLightboxOpen(false),
  });

  const handlePrev = () => {
    if (images.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (images.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
    if (!isLightboxOpen || images.length <= 1) return;
    const handleArrows = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
    };
    window.addEventListener("keydown", handleArrows);
    return () => window.removeEventListener("keydown", handleArrows);
  }, [isLightboxOpen, images.length]);

  return (
    <>
      <div className="mb-10">
        <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-[24px] border border-[#d6eaf0] bg-[#e1f6fa]/40 shadow-sm">
          <button
            type="button"
            disabled={!hasImages}
            onClick={() => hasImages && setIsLightboxOpen(true)}
            aria-label={hasImages ? `View ${shipName} photo full screen` : undefined}
            className="group absolute inset-0 block h-full w-full cursor-zoom-in text-left disabled:cursor-default"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage?.id ?? safeIndex}
                initial={shouldReduce ? undefined : { opacity: 0.35 }}
                animate={shouldReduce ? undefined : { opacity: 1 }}
                exit={shouldReduce ? undefined : { opacity: 0.35 }}
                transition={{ duration: 0.25, ease: HOME_EASE }}
                className="absolute inset-0 h-full w-full"
              >
                <SafeImage
                  src={resolveApiImageUrl(activeImage?.imageUrl)}
                  alt={activeImage ? shipName : ""}
                  fill
                  priority
                  sizes="(max-width: 1240px) 100vw, 1240px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  unoptimized
                  placeholderLabel={copy.noPhoto}
                  placeholderVariant="light"
                  placeholderSize="lg"
                />
              </motion.div>
            </AnimatePresence>
            {hasImages && (
              <span className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-[#102c4c]/75 text-white backdrop-blur-xs transition group-hover:bg-[#102c4c]">
                <FiMaximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute top-1/2 left-4 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[#102c4c]/80 text-white backdrop-blur-xs transition hover:bg-[#087ea5]"
              >
                <FiChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute top-1/2 right-4 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[#102c4c]/80 text-white backdrop-blur-xs transition hover:bg-[#087ea5]"
              >
                <FiChevronRight className="h-5 w-5" />
              </button>
              <span className="pointer-events-none absolute right-4 bottom-4 z-10 rounded-full bg-[#102c4c]/85 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-xs">
                {safeIndex + 1} {copy.photoOf} {images.length}
              </span>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
            {images.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${copy.viewPhoto} ${index + 1} ${copy.photoOf} ${images.length}`}
                aria-pressed={safeIndex === index}
                className={`relative h-18 w-28 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-[#e1f6fa]/40 transition ${
                  safeIndex === index
                    ? "border-[#087ea5]"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <SafeImage
                  src={resolveApiImageUrl(image.imageUrl)}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-cover"
                  unoptimized
                  placeholderVariant="light"
                  placeholderSize="xs"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && activeImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${shipName} gallery`}
            initial={shouldReduce ? undefined : { opacity: 0 }}
            animate={shouldReduce ? undefined : { opacity: 1 }}
            exit={shouldReduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2, ease: HOME_EASE }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#102c4c]/95 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setIsLightboxOpen(false)}
          >
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
              animate={shouldReduce ? undefined : { opacity: 1, scale: 1 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: HOME_EASE }}
              className="relative flex w-full max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <span className="text-sm font-bold">
                {shipName} &middot; {safeIndex + 1} {copy.photoOf} {images.length}
              </span>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close photo viewer"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white text-[#102c4c] transition hover:bg-[#e1f6fa]"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-[65vh] w-full overflow-hidden rounded-2xl bg-[#0a1d33]">
              <SafeImage
                src={resolveApiImageUrl(activeImage.imageUrl)}
                alt={shipName}
                fill
                sizes="100vw"
                className="object-contain"
                unoptimized
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-[#102c4c] shadow-md transition hover:bg-[#e1f6fa]"
                  >
                    <FiChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-[#102c4c] shadow-md transition hover:bg-[#e1f6fa]"
                  >
                    <FiChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex max-w-full gap-2.5 overflow-x-auto pb-1">
                {images.map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`${copy.viewPhoto} ${index + 1} ${copy.photoOf} ${images.length}`}
                    className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition ${
                      safeIndex === index
                        ? "border-[#087ea5]"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <SafeImage
                      src={resolveApiImageUrl(image.imageUrl)}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
