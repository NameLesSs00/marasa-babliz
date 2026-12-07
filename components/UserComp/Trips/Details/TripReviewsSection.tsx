"use client";

import React, { useMemo, useState } from "react";
import { FiEdit3, FiMessageSquare, FiStar, FiX } from "react-icons/fi";
import { TripReviewItem } from "@/models/review";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { TripReviewModal } from "./TripReviewModal";

const PAGE_STEP = 6;

interface TripReviewsSectionProps {
  tripId: number;
  tripTitle?: string;
  averageRating?: number;
  totalReviews?: number;
  reviews?: TripReviewItem[];
  isLoading?: boolean;
  dict: Dictionary["tripDetails"];
}

export const TripReviewsSection: React.FC<TripReviewsSectionProps> = ({
  tripId,
  tripTitle,
  averageRating = 0,
  totalReviews = 0,
  reviews = [],
  isLoading = false,
  dict,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStar, setSelectedStar] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_STEP);

  const displayRating = averageRating > 0 ? averageRating.toFixed(1) : "0.0";
  const displayTotal = totalReviews > 0 ? totalReviews : reviews.length;

  const distribution = useMemo(() => {
    const counts = [0, 0, 0, 0, 0];
    reviews.forEach((r) => {
      const idx = Math.max(1, Math.min(5, Math.round(r.rate || 5))) - 1;
      counts[idx]++;
    });
    const total = reviews.length;
    return [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: counts[star - 1],
      pct: total > 0 ? Math.round((counts[star - 1] / total) * 100) : 0,
    }));
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    if (selectedStar === null) return reviews;
    return reviews.filter(
      (r) => Math.max(1, Math.min(5, Math.round(r.rate || 5))) === selectedStar
    );
  }, [reviews, selectedStar]);

  const visibleReviews = filteredReviews.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredReviews.length - visibleCount);

  const handleToggleStarFilter = (star: number) => {
    setSelectedStar((prev) => (prev === star ? null : star));
    setVisibleCount(PAGE_STEP);
  };

  return (
    <section className="mt-14 border-t border-slate-200 pt-10 font-[family-name:var(--font-lato)]">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Sticky Rating Summary Card */}
        <aside className="space-y-6 rounded-3xl border border-[#d6eaf0] bg-white p-6 shadow-xs lg:sticky lg:top-28 lg:col-span-4 sm:p-7">
          <div>
            <h3 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#102c4c]">
              {dict.reviews}
            </h3>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-cormorant)] text-4xl font-bold text-[#102c4c]">
                {displayRating}
              </span>
              <span className="text-base font-medium text-slate-400">/ 5</span>
            </div>
            <div className="mt-1.5 flex items-center gap-1 text-[#087ea5]">
              {[1, 2, 3, 4, 5].map((s) => (
                <FiStar
                  key={s}
                  className={`h-4 w-4 ${
                    displayTotal > 0 && s <= Math.round(Number(displayRating))
                      ? "fill-[#087ea5] text-[#087ea5]"
                      : "text-slate-200"
                  }`}
                />
              ))}
              <span className="ml-2 text-xs text-slate-500">
                {dict.basedOnReviews} ({displayTotal})
              </span>
            </div>
          </div>

          {/* Clickable Star Distribution Bars */}
          <div className="space-y-2 border-t border-slate-100 pt-4">
            {distribution.map((item) => {
              const isSelected = selectedStar === item.star;
              return (
                <button
                  key={item.star}
                  type="button"
                  disabled={reviews.length === 0}
                  onClick={() => handleToggleStarFilter(item.star)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 text-xs transition disabled:cursor-default ${
                    isSelected
                      ? "bg-[#e1f6fa] ring-1 ring-[#087ea5]"
                      : "hover:bg-[#f7fcfd]"
                  }`}
                >
                  <span className="w-14 shrink-0 text-left font-semibold text-[#102c4c]">
                    {item.star} {dict.stars}
                  </span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#087ea5] transition-all duration-500"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right font-mono text-[11px] font-medium text-slate-500">
                    {item.pct}%
                  </span>
                </button>
              );
            })}
          </div>

          {/* Write a Review CTA */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#102c4c] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#087ea5]"
          >
            <FiEdit3 className="text-sm" aria-hidden="true" />
            <span>{dict.writeReview}</span>
          </button>
        </aside>

        {/* Right Responsive Reviews List */}
        <div className="space-y-5 lg:col-span-8">
          {selectedStar !== null && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6eaf0] bg-white px-4 py-3 text-xs font-semibold text-[#102c4c]">
              <span>
                Showing {filteredReviews.length} review
                {filteredReviews.length === 1 ? "" : "s"} with {selectedStar}{" "}
                {dict.stars}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedStar(null);
                  setVisibleCount(PAGE_STEP);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#f7fcfd] px-3 py-1 font-bold text-[#087ea5] ring-1 ring-[#d6eaf0] hover:bg-[#e1f6fa]"
              >
                <FiX className="h-3.5 w-3.5" />
                <span>Clear filter</span>
              </button>
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[1, 2, 3, 4].map((idx) => (
                <div
                  key={idx}
                  className="h-48 animate-pulse rounded-3xl border border-[#d6eaf0] bg-white p-6"
                />
              ))}
            </div>
          ) : visibleReviews.length > 0 ? (
            <>
              <div
                className={`grid gap-4 ${
                  visibleReviews.length === 1
                    ? "grid-cols-1"
                    : "grid-cols-1 md:grid-cols-2"
                }`}
              >
                {visibleReviews.map((rev) => {
                  const initials = [rev.firstName?.[0], rev.lastName?.[0]]
                    .filter(Boolean)
                    .join("")
                    .toUpperCase();
                  return (
                    <article
                      key={rev.id}
                      className="flex flex-col justify-between rounded-3xl border border-[#d6eaf0] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
                    >
                      <div>
                        <div className="mb-3 flex items-center gap-1 text-[#087ea5]">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <FiStar
                              key={s}
                              className={`h-4 w-4 ${
                                s <= (rev.rate || 5)
                                  ? "fill-[#087ea5] text-[#087ea5]"
                                  : "text-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                          &ldquo;{rev.comment}&rdquo;
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[#102c4c] sm:text-sm">
                            {rev.firstName} {rev.lastName}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {rev.createdAt
                              ? new Date(rev.createdAt).toLocaleDateString()
                              : "Verified Traveler"}
                          </p>
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#102c4c] text-xs font-bold uppercase text-[#e1f6fa]">
                          {initials || "T"}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Show More / Show Less Controls */}
              {(remainingCount > 0 || visibleCount > PAGE_STEP) && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {remainingCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_STEP)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#d6eaf0] bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#102c4c] transition hover:border-[#087ea5] hover:bg-[#e1f6fa]/40"
                    >
                      Show more reviews ({remainingCount} more)
                    </button>
                  )}
                  {visibleCount > PAGE_STEP && (
                    <button
                      type="button"
                      onClick={() => setVisibleCount(PAGE_STEP)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500 transition hover:text-[#102c4c]"
                    >
                      Show less
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="space-y-3 rounded-3xl border border-[#d6eaf0] bg-white p-8 text-center">
              <FiMessageSquare className="mx-auto text-4xl text-[#087ea5]" />
              <h4 className="font-[family-name:var(--font-cormorant)] text-xl font-bold text-[#102c4c]">
                {selectedStar !== null ? "No matching reviews" : dict.noReviewsYet}
              </h4>
              <p className="mx-auto max-w-sm text-xs text-slate-500">
                {selectedStar !== null
                  ? `No reviews with ${selectedStar} ${dict.stars} yet.`
                  : dict.beFirstReview}
              </p>
            </div>
          )}
        </div>
      </div>

      <TripReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        tripId={tripId}
        tripTitle={tripTitle}
        dict={dict}
      />
    </section>
  );
};

export default TripReviewsSection;
