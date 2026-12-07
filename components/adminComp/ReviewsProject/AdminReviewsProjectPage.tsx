"use client";

import { useState } from "react";
import {
  FiStar,
  FiSearch,
  FiTrash2,
  FiLoader,
  FiAlertCircle,
  FiChevronLeft,
  FiChevronRight,
  FiMail,
  FiCalendar,
} from "react-icons/fi";
import { toast } from "sonner";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import ConfirmDeleteDialog from "@/components/adminComp/Common/ConfirmDeleteDialog";
import {
  useReviewsProjectList,
  useDeleteReviewProject,
} from "@/features/reviews/useReviewsProject";
import { ReviewProjectItem } from "@/models/reviewsProject";

const PAGE_SIZE = 10;

export default function AdminReviewsProjectPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState<ReviewProjectItem | null>(null);

  const { data, isLoading, isError } = useReviewsProjectList({
    pageNumber: page,
    pageSize: PAGE_SIZE,
  });

  const deleteMutation = useDeleteReviewProject();
  const reviews: ReviewProjectItem[] = data?.data ?? [];

  // Filter reviews by rating and search
  const filtered = reviews.filter((item) => {
    const matchesSearch = searchQuery.trim()
      ? `${item.firstName} ${item.lastName} ${item.email} ${item.comment}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      : true;

    if (!matchesSearch) return false;

    if (ratingFilter === "5") return Math.round(item.rate) === 5;
    if (ratingFilter === "4") return Math.round(item.rate) === 4;
    if (ratingFilter === "3") return Math.round(item.rate) <= 3;
    return true;
  });

  const filterTabs = [
    { id: "all", label: "All Ratings" },
    { id: "5", label: "5 Stars" },
    { id: "4", label: "4 Stars" },
    { id: "3", label: "3 Stars & Below" },
  ];

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      toast.success("Review deleted successfully.");
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete review. Please try again.");
    }
  };

  return (
    <>
      <AdminShell
        eyebrow="Quality & Feedback"
        title="Platform Reviews (ReviewsProject)"
        subtitle="Manage website testimonials, overall traveler satisfaction ratings, and review submissions."
      >
        <div className="space-y-6">
          {/* Search & Filter Bar */}
          <div className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search reviewer, email, or comment..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm text-[#102c4c] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
              />
              <FiSearch className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setRatingFilter(tab.id);
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    ratingFilter === tab.id
                      ? "bg-[#102c4c] text-white"
                      : "text-[#102c4c]/70 hover:bg-[#f7fcfd]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="bg-white rounded-[24px] p-16 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 flex flex-col items-center justify-center gap-3">
              <FiLoader className="w-8 h-8 text-[#102c4c] animate-spin" />
              <p className="font-[family-name:var(--font-lato)] text-sm text-[#4c6577]">
                Loading platform reviews...
              </p>
            </div>
          )}

          {/* Error State */}
          {isError && !isLoading && (
            <div className="bg-white rounded-[24px] p-16 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-red-100 flex flex-col items-center justify-center gap-3">
              <FiAlertCircle className="w-8 h-8 text-red-400" />
              <p className="font-[family-name:var(--font-lato)] text-sm text-[#4c6577]">
                Failed to load reviews from API.
              </p>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !isError && filtered.length === 0 && (
            <div className="bg-white rounded-[24px] sm:rounded-[28px] p-10 sm:p-16 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-[#102c4c]/5 text-[#102c4c] flex items-center justify-center mb-4">
                <FiStar className="w-8 h-8 text-[#087ea5]" />
              </div>
              <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#102c4c]">
                {searchQuery || ratingFilter !== "all"
                  ? "No Matching Reviews"
                  : "No Platform Reviews Found"}
              </h2>
              <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#4c6577] max-w-md mt-2">
                {searchQuery || ratingFilter !== "all"
                  ? "Try adjusting your search criteria or rating filter."
                  : "Platform feedback and traveler ratings submitted through the homepage will appear here."}
              </p>
            </div>
          )}

          {/* Reviews List */}
          {!isLoading && !isError && filtered.length > 0 && (
            <div className="bg-white rounded-[24px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 overflow-hidden">
              <div className="p-5 border-b border-[#102c4c]/10 flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-bold text-[#102c4c]">
                  Platform Reviews
                </h2>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#f7fcfd] text-[#102c4c] border border-[#102c4c]/10">
                  {filtered.length} Reviews
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-2">
                {filtered.map((item) => {
                  const initials = [item.firstName?.[0], item.lastName?.[0]]
                    .filter(Boolean)
                    .join("")
                    .toUpperCase();
                  const formattedDate = item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString()
                    : "";

                  return (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#d6eaf0] bg-white p-5 shadow-2xs transition hover:border-[#087ea5]/40 hover:shadow-sm"
                    >
                      <div className="space-y-3.5">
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
                              onClick={() => setDeleteTarget(item)}
                              aria-label={`Delete review from ${item.firstName}`}
                              disabled={deleteMutation.isPending}
                              className="cursor-pointer rounded-xl p-2 text-[#4c6577] transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                            >
                              <FiTrash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <p className="rounded-xl border border-[#e7f1f5] bg-[#f7fcfd] p-3.5 font-[family-name:var(--font-lato)] text-xs leading-relaxed text-[#102c4c]/85 sm:text-sm">
                          &ldquo;{item.comment}&rdquo;
                        </p>
                      </div>

                      {formattedDate && (
                        <div className="mt-4 flex items-center justify-end border-t border-slate-100 pt-3 text-[11px] text-[#4c6577]">
                          <span className="inline-flex items-center gap-1">
                            <FiCalendar className="h-3 w-3 text-[#087ea5]" />
                            <span>{formattedDate}</span>
                          </span>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {/* Pagination */}
              <div className="px-5 py-4 border-t border-[#102c4c]/10 flex items-center justify-between gap-3">
                <p className="font-[family-name:var(--font-lato)] text-xs text-[#4c6577]">
                  Page {page}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="p-2 rounded-lg text-[#102c4c] hover:bg-[#f7fcfd] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={reviews.length < PAGE_SIZE}
                    className="p-2 rounded-lg text-[#102c4c] hover:bg-[#f7fcfd] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                  >
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </AdminShell>

      <ConfirmDeleteDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Platform Review"
        description={
          deleteTarget
            ? `Are you sure you want to delete the review by ${deleteTarget.firstName} ${deleteTarget.lastName}? This action cannot be undone.`
            : undefined
        }
        isPending={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onClose={() => {
          if (!deleteMutation.isPending) {
            setDeleteTarget(null);
          }
        }}
      />
    </>
  );
}
