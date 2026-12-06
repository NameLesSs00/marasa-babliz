"use client";

import { FiStar } from "react-icons/fi";
import type { ReviewProjectItem } from "@/models/reviewsProject";

interface ReviewCardProps {
  review: ReviewProjectItem;
  locale: string;
  widthClassName: string;
}

export default function ReviewCard({
  review,
  locale,
  widthClassName,
}: ReviewCardProps) {
  const date = new Date(review.createdAt);
  const formattedDate = Number.isNaN(date.getTime())
    ? ""
    : new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
      }).format(date);
  const name = [review.firstName, review.lastName].filter(Boolean).join(" ");

  return (
    <article
      className={`flex min-h-[300px] flex-col self-stretch rounded-[20px] border border-[#f5e5cc] bg-[#fffaf1] p-7 shadow-[0_7px_20px_rgba(117,85,22,0.04)] even:border-[#d8edf2] even:bg-[#eef9fc] sm:p-8 ${widthClassName}`}
    >
      <div
        role="img"
        className="mb-4 flex items-center gap-1 text-[#e8910c]"
        aria-label={`${review.rate} out of 5 stars`}
      >
        {Array.from({ length: 5 }, (_, index) => (
          <FiStar
            key={index}
            className={index < review.rate ? "fill-current" : "text-[#d5dfdc]"}
            size={17}
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="flex-1 whitespace-pre-line font-[family-name:var(--font-lato)] text-[16px] leading-[1.65] text-[#102c4c]">
        &ldquo;{review.comment}&rdquo;
      </p>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#dce5df] pt-5">
        <div>
          <p className="font-[family-name:var(--font-lato)] text-sm font-bold text-[#102c4c]">
            {name}
          </p>
          {formattedDate && (
            <p className="mt-0.5 text-xs text-[#4c6577]">{formattedDate}</p>
          )}
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0d84a8] text-sm font-bold uppercase text-white">
          {name.slice(0, 1) || "G"}
        </span>
      </div>
    </article>
  );
}
