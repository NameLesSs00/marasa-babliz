"use client";

import { FiArrowRight, FiStar } from "react-icons/fi";

interface ReviewRatingCardProps {
  averageRating: number;
  totalReviews: number;
  totalReviewsLabel: string;
  onWriteReview: () => void;
  writeReview: string;
}

export default function ReviewRatingCard({
  averageRating,
  totalReviews,
  totalReviewsLabel,
  onWriteReview,
  writeReview,
}: ReviewRatingCardProps) {
  return (
    <div className="flex flex-col items-start gap-4 min-[801px]:items-end">
      <div className="flex items-center gap-[14px]">
        {averageRating > 0 && (
          <div
            role="img"
            aria-label={`${averageRating.toFixed(1)} out of 5 stars`}
            className="flex items-center gap-1"
          >
            {Array.from({ length: 5 }, (_, index) => (
              <FiStar
                key={index}
                aria-hidden="true"
                className="h-[18px] w-[18px] fill-[#ffad3d] text-[#ffad3d]"
              />
            ))}
          </div>
        )}
        <div>
          {averageRating > 0 && (
            <strong className="block text-2xl font-extrabold leading-none text-[#102d38]">
              {averageRating.toFixed(1)}
            </strong>
          )}
          <span className="mt-1 block text-xs text-[#708087]">
            <strong className="mr-1 text-sm text-[#102d38]">
              {totalReviews}
            </strong>
            {" "}
            {totalReviewsLabel}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={onWriteReview}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#d7e0df] bg-white px-5 py-2.5 text-sm font-bold text-[#07344f] transition hover:border-[#08717a] hover:text-[#08717a]"
      >
        {writeReview}
        <FiArrowRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}
