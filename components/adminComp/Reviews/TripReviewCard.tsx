import {
  FiCalendar,
  FiCompass,
  FiMail,
  FiMapPin,
  FiStar,
  FiTrash2,
} from "react-icons/fi";
import { TripReviewItem } from "@/models/review";

interface TripReviewCardProps {
  item: TripReviewItem;
  isDeleting: boolean;
  onDelete: (item: TripReviewItem) => void;
}

export default function TripReviewCard({
  item,
  isDeleting,
  onDelete,
}: TripReviewCardProps) {
  const formattedDate = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString()
    : "";
  const initials = [item.firstName?.[0], item.lastName?.[0]]
    .filter(Boolean)
    .join("")
    .toUpperCase();

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#d6eaf0] bg-white p-5 shadow-2xs transition hover:border-[#087ea5]/40 hover:shadow-sm">
      <div className="space-y-3.5">
        {/* Top Row: Avatar, Reviewer, Rating & Delete */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#102c4c] text-xs font-bold uppercase text-[#e1f6fa]">
              {initials || "T"}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="truncate font-[family-name:var(--font-lato)] text-sm font-bold text-[#102c4c] sm:text-base">
                  {item.firstName} {item.lastName}
                </h3>
                <span className="shrink-0 rounded-md bg-[#102c4c]/5 px-1.5 py-0.5 text-[10px] font-bold text-[#4c6577]">
                  #{item.id}
                </span>
              </div>
              {item.email && (
                <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-[#4c6577]">
                  <FiMail className="h-3 w-3 shrink-0 text-[#087ea5]" />
                  <span className="truncate">{item.email}</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <div className="flex items-center gap-0.5 rounded-full border border-[#d6eaf0] bg-[#f7fcfd] px-2.5 py-1">
              {Array.from({ length: 5 }).map((_, s) => (
                <FiStar
                  key={s}
                  className={`h-3 w-3 ${
                    s < item.rate
                      ? "fill-[#087ea5] text-[#087ea5]"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => onDelete(item)}
              aria-label={`Delete review from ${item.firstName}`}
              disabled={isDeleting}
              className="cursor-pointer rounded-xl p-2 text-[#4c6577] transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
            >
              <FiTrash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Comment */}
        <p className="rounded-xl border border-[#e7f1f5] bg-[#f7fcfd] p-3.5 font-[family-name:var(--font-lato)] text-xs leading-relaxed text-[#102c4c]/85 sm:text-sm">
          &ldquo;{item.comment}&rdquo;
        </p>
      </div>

      {/* Footer: Trip & Date */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] text-[#4c6577]">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {item.tripName && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#e1f6fa]/60 px-2.5 py-0.5 font-semibold text-[#102c4c]">
              <FiCompass className="h-3 w-3 shrink-0 text-[#087ea5]" />
              <span className="truncate max-w-[200px]">{item.tripName}</span>
            </span>
          )}
          {item.destination && (
            <span className="inline-flex items-center gap-1 text-[#4c6577]">
              <FiMapPin className="h-3 w-3 shrink-0 text-[#087ea5]" />
              <span>{item.destination}</span>
            </span>
          )}
        </div>

        {formattedDate && (
          <span className="inline-flex items-center gap-1 shrink-0">
            <FiCalendar className="h-3 w-3 text-[#087ea5]" />
            <span>{formattedDate}</span>
          </span>
        )}
      </div>
    </article>
  );
}
