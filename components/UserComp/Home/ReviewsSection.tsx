"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiMessageSquare,
  FiRefreshCw,
} from "react-icons/fi";
import { LuShell } from "react-icons/lu";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useAllReviewsProject } from "@/features/reviews/useReviewsProject";
import AddReviewModal from "./AddReviewModal";
import { HOME_TRANSITION, HOME_VIEWPORT, homeStaggerTransition } from "@/shared/utils/homeMotion";
import ReviewCard from "./ReviewCard";
import ReviewRatingCard from "./ReviewRatingCard";

function ReviewCardsSkeleton() {
  return (
    <div className="flex gap-[22px] overflow-hidden px-2 py-8">
      {Array.from({ length: 3 }, (_, index) => (
        <div
          key={index}
          className="h-[310px] w-[calc(100vw-68px)] max-w-[420px] shrink-0 animate-pulse rounded-[24px] bg-[#e8f0ee] sm:w-[330px] lg:w-[29vw] xl:w-[390px]"
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const { locale, dictionary } = useLocale();
  const reviewDict = dictionary.homePage?.reviews as {
    eyebrow?: string;
    heading?: string;
    divider?: string;
    totalReviews?: string;
    writeReview?: string;
    noReviews?: string;
    noReviewsDesc?: string;
    loadError?: string;
    retry?: string;
    refreshError?: string;
    previousReviews?: string;
    nextReviews?: string;
  };
  const t = {
    eyebrow: reviewDict?.eyebrow || "GUEST STORIES",
    heading: reviewDict?.heading || "Good times. Great memories.",
    divider:
      reviewDict?.divider ||
      "A space for genuine guest experiences, from first-time snorkelers to returning divers.",
    totalReviews: reviewDict?.totalReviews || "Total reviews",
    writeReview: reviewDict?.writeReview || "Write a Review",
    noReviews: reviewDict?.noReviews || "No current reviews yet",
    noReviewsDesc:
      reviewDict?.noReviewsDesc ||
      "Guest stories will appear here when travelers share their experiences.",
    loadError: reviewDict?.loadError || "We couldn't load reviews right now.",
    retry: reviewDict?.retry || "Try again",
    refreshError:
      reviewDict?.refreshError ||
      "We couldn't refresh reviews. Previously loaded reviews are still shown.",
    previousReviews: reviewDict?.previousReviews || "Previous reviews",
    nextReviews: reviewDict?.nextReviews || "Next reviews",
  };
  const { data: reviews, isLoading, isError, refetch } = useAllReviewsProject();
  const shouldReduceMotion = useReducedMotion();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [maxDrag, setMaxDrag] = useState(0);
  const [canGoPrevious, setCanGoPrevious] = useState(false);
  const [canGoNext, setCanGoNext] = useState(false);
  const reviewItems = reviews ?? [];

  const syncNavigation = useCallback((position: number, limit: number) => {
    setCanGoPrevious(position < -2);
    setCanGoNext(limit > 2 && position > -limit + 2);
  }, []);

  useMotionValueEvent(x, "change", (position) => {
    syncNavigation(position, maxDrag);
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const updateBounds = () => {
      const limit = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxDrag(limit);
      if (x.get() < -limit) x.set(-limit);
      syncNavigation(x.get(), limit);
    };

    updateBounds();
    const observer = new ResizeObserver(updateBounds);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [reviewItems.length, syncNavigation, x]);

  const averageRating =
    reviewItems.length > 0
      ? reviewItems.reduce((sum, review) => sum + review.rate, 0) /
        reviewItems.length
      : 0;
  const hasLoadedReviews = reviews !== undefined;
  const hasReviews = reviewItems.length > 0;

  const moveRail = (direction: -1 | 1) => {
    const step = Math.min(
      viewportRef.current?.clientWidth ?? 360,
      420
    );
    const nextPosition = Math.max(
      -maxDrag,
      Math.min(0, x.get() + direction * step)
    );
    if (shouldReduceMotion) {
      x.set(nextPosition);
      return;
    }
    animate(x, nextPosition, { type: "spring", stiffness: 280, damping: 32 });
  };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-white py-16 sm:py-[100px]"
      aria-labelledby="reviews-title"
    >
      {/* Offset Corner Background Icons */}
      <FiMessageSquare
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute top-6 -right-4 z-0 h-14 w-14 rotate-12 select-none text-[#1692a4]/16 sm:top-10 sm:right-10 sm:h-20 sm:w-20"
      />
      <LuShell
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute -bottom-6 -left-6 z-0 h-24 w-24 -rotate-12 select-none text-[#087ea5]/12 sm:bottom-2 sm:left-6 sm:h-32 sm:w-32"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={HOME_VIEWPORT}
          transition={HOME_TRANSITION}
          className="mb-10 flex flex-col gap-7 md:mb-12 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-[660px]">
            <p className="mb-[15px] flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#087ea5]">
              <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#e1f6fa]" />
              <span>{t.eyebrow}</span>
            </p>
            <h2
              id="reviews-title"
              className="font-[family-name:var(--font-lato)] text-[35px] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#102c4c] sm:text-[42px] lg:text-[49px]"
            >
              {t.heading}
            </h2>
            <p className="mt-[15px] max-w-[570px] font-[family-name:var(--font-lato)] text-[16px] leading-[1.65] text-[#51697c] sm:text-[17px]">
              {t.divider}
            </p>
          </div>

          <div className="flex items-center justify-between gap-5 md:justify-end">
            {hasLoadedReviews && (
              <ReviewRatingCard
                averageRating={averageRating}
                totalReviews={reviewItems.length}
                totalReviewsLabel={t.totalReviews}
                onWriteReview={() => setIsModalOpen(true)}
                writeReview={t.writeReview}
              />
            )}
            {hasReviews && (
              <div className="hidden gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => moveRail(1)}
                  disabled={!canGoPrevious}
                  aria-label={t.previousReviews}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#c9e4ed] bg-white text-[#087ea5] transition hover:border-[#087ea5] hover:bg-[#087ea5] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => moveRail(-1)}
                  disabled={!canGoNext}
                  aria-label={t.nextReviews}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#c9e4ed] bg-white text-[#087ea5] transition hover:border-[#087ea5] hover:bg-[#087ea5] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {isLoading ? (
          <ReviewCardsSkeleton />
        ) : isError && !hasReviews ? (
          <div className="rounded-3xl border border-[#dbe8ed] bg-[#fbfcfa] px-6 py-12 text-center shadow-sm">
            <p className="text-[#51697c]">{t.loadError}</p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#087ea5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#076b8b]"
            >
              <FiRefreshCw size={15} aria-hidden="true" />
              {t.retry}
            </button>
          </div>
        ) : !hasReviews ? (
          <div className="rounded-3xl border border-dashed border-[#c9e4ed] bg-[#fbfcfa] px-6 py-14 text-center">
            <p className="font-[family-name:var(--font-lato)] text-2xl font-bold text-[#102c4c]">
              {t.noReviews}
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#51697c]">
              {t.noReviewsDesc}
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#087ea5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#076b8b]"
            >
              {t.writeReview}
              <FiArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <>
            {isError && (
              <p role="status" className="mb-2 text-sm text-[#b42318]">
                {t.refreshError}
              </p>
            )}
            <div
              ref={viewportRef}
              role="region"
              className="overflow-x-clip overflow-y-visible"
              aria-label={t.heading}
            >
              <motion.div
                ref={trackRef}
                drag="x"
                dragConstraints={{ left: -maxDrag, right: 0 }}
                dragElastic={0.04}
                dragMomentum={!shouldReduceMotion}
                style={{ x, touchAction: "pan-y" }}
                className="flex w-max cursor-grab items-stretch gap-[22px] px-2 py-8 active:cursor-grabbing"
              >
                {reviewItems.map((review, index) => (
                  <motion.div
                    key={review.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={HOME_VIEWPORT}
                    transition={homeStaggerTransition(index, 0.07)}
                    className="flex shrink-0"
                  >
                    <ReviewCard
                      review={review}
                      locale={locale}
                      widthClassName="w-[calc(100vw-68px)] max-w-[420px] shrink-0 sm:w-[330px] lg:w-[29vw] xl:w-[390px]"
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </>
        )}
      </div>

      <AddReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
