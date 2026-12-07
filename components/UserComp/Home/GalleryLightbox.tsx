"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { HOME_EASE } from "@/shared/utils/homeMotion";
import { GalleryImageItem } from "@/models/gallery";
import SafeImage from "@/shared/components/SafeImage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";

interface GalleryLightboxProps {
  images: GalleryImageItem[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onClose: () => void;
  labels: {
    photo: string;
    viewer: string;
    close: string;
    previous: string;
    next: string;
  };
}

export default function GalleryLightbox({
  images,
  activeIndex,
  onActiveIndexChange,
  onClose,
  labels,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const currentImage = images[activeIndex] ?? images[0];
  const currentSrc = resolveApiImageUrl(currentImage?.imageUrl);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const closeDialog = () => dialogRef.current?.close();
  const previous = () =>
    onActiveIndexChange((activeIndex - 1 + images.length) % images.length);
  const next = () => onActiveIndexChange((activeIndex + 1) % images.length);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft" && images.length > 1) {
      event.preventDefault();
      previous();
    } else if (event.key === "ArrowRight" && images.length > 1) {
      event.preventDefault();
      next();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={labels.viewer}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
      className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none overflow-hidden border-0 bg-[#041923]/95 p-0 text-white backdrop:bg-black/70"
    >
      <div className="grid h-full grid-rows-[auto_1fr_auto]">
        <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <p className="font-[family-name:var(--font-lato)] text-sm font-semibold text-white/80">
            {labels.photo.replace("{{number}}", String(activeIndex + 1))}
            <span className="px-2 text-white/50">/</span>
            {images.length}
          </p>
          <button
            type="button"
            onClick={closeDialog}
            aria-label={labels.close}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8de4ed]"
          >
            <FiX aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex min-h-0 items-center justify-center px-14 py-2 sm:px-24">
          {images.length > 1 && (
            <button
              type="button"
              onClick={previous}
              aria-label={labels.previous}
              className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8de4ed] sm:left-7"
            >
              <FiChevronLeft aria-hidden="true" className="h-6 w-6" />
            </button>
          )}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage?.id ?? activeIndex}
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: HOME_EASE }}
              className="relative h-full w-full max-w-6xl"
            >
              <SafeImage
                src={currentSrc}
                alt={labels.photo.replace("{{number}}", String(activeIndex + 1))}
                fill
                sizes="100vw"
                className="object-contain"
                placeholderVariant="dark"
                placeholderSize="lg"
              />
            </motion.div>
          </AnimatePresence>
          {images.length > 1 && (
            <button
              type="button"
              onClick={next}
              aria-label={labels.next}
              className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8de4ed] sm:right-7"
            >
              <FiChevronRight aria-hidden="true" className="h-6 w-6" />
            </button>
          )}
        </div>

        <div className="h-4" aria-hidden="true" />
      </div>
    </dialog>
  );
}
