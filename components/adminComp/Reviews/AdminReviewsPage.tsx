"use client";

import { useMemo, useState } from "react";
import {
  FiAlertCircle,
  FiChevronLeft,
  FiChevronRight,
  FiFilter,
  FiLoader,
  FiMessageSquare,
  FiSearch,
  FiStar,
} from "react-icons/fi";
import { toast } from "sonner";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import ConfirmDeleteDialog from "@/components/adminComp/Common/ConfirmDeleteDialog";
import { useTripsQuery } from "@/features/trips/useTrips";
import {
  useDeleteTripReview,
  useTripReviewAverage,
  useTripReviewsList,
} from "@/features/reviews/useTripReviews";
import { TripReviewItem } from "@/models/review";
import TripReviewCard from "./TripReviewCard";

const PAGE_SIZE = 15;

export default function AdminReviewsPage() {
  const [page, setPage] = useState(1);
  const [selectedTripId, setSelectedTripId] = useState<number | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState<TripReviewItem | null>(null);

  const tripsQuery = useTripsQuery({ language: "EN" });
  const trips = tripsQuery.data || [];

  const queryParams = useMemo(() => {
    return {
      PageNumber: page,
      PageSize: PAGE_SIZE,
      TripId: selectedTripId === "all" ? undefined : selectedTripId,
    };
  }, [page, selectedTripId]);

  const reviewsQuery = useTripReviewsList(queryParams);
  const deleteMutation = useDeleteTripReview();

  const activeTripId = selectedTripId === "all" ? null : selectedTripId;
  const averageQuery = useTripReviewAverage(activeTripId, Boolean(activeTripId));

  const reviews = reviewsQuery.data?.data || [];

  const filterTabs = [
    { id: "all", label: "All Ratings" },
    { id: "5", label: "5 Stars" },
    { id: "4", label: "4 Stars" },
    { id: "3", label: "3 Stars & Below" },
  ];

  const filtered = useMemo(() => {
    return reviews.filter((item) => {
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const matches =
          `${item.firstName} ${item.lastName} ${item.email} ${item.comment} ${item.tripName} ${item.destination}`
            .toLowerCase()
            .includes(q);
        if (!matches) return false;
      }

      if (ratingFilter === "5") return Math.round(item.rate) === 5;
      if (ratingFilter === "4") return Math.round(item.rate) === 4;
      if (ratingFilter === "3") return Math.round(item.rate) <= 3;
      return true;
    });
  }, [reviews, searchQuery, ratingFilter]);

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
        title="Trip Reviews"
        subtitle="Manage customer feedback, verified traveler ratings, and excursion reviews across Egypt."
      >
        <div className="space-y-6">
          {/* Controls: Search, Trip Filter, Rating Tabs */}
          <div className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:max-w-md">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reviewer, excursion, or comment..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm text-[#102c4c] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
                />
                <FiSearch className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>

              {/* Trip Selector */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <FiFilter className="w-4 h-4 text-[#087ea5] shrink-0" />
                <select
                  value={selectedTripId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedTripId(val === "all" ? "all" : Number(val));
                    setPage(1);
                  }}
                  className="w-full sm:w-72 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm font-semibold text-[#102c4c] focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20"
                >
                  <option value="all">All Trips & Excursions</option>
                  {trips.map((trip) => (
                    <option key={trip.id} value={trip.id}>
                      {trip.name} (ID: {trip.id})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Rating Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRatingFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    ratingFilter === tab.id
                      ? "bg-[#102c4c] text-white shadow-xs"
                      : "bg-[#f7fcfd] text-[#102c4c]/80 hover:bg-[#e1f6fa]/60"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Trip Average Banner (Active when specific trip selected) */}
            {activeTripId && averageQuery.data?.data && (
              <div className="bg-[#f7fcfd] rounded-xl p-3.5 border border-[#102c4c]/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-[#102c4c] font-semibold">
                  <FiStar className="w-4 h-4 fill-[#087ea5] text-[#087ea5]" />
                  <span>
                    Average Rating:{" "}
                    <strong className="font-bold">
                      {averageQuery.data.data.averageRate.toFixed(1)} / 5.0
                    </strong>
                  </span>
                  <span className="text-[#4c6577] font-normal">
                    ({averageQuery.data.data.totalReviews} Total Reviews)
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Loading State */}
          {reviewsQuery.isLoading && (
            <div className="bg-white rounded-[24px] p-16 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 flex flex-col items-center justify-center gap-3">
              <FiLoader className="w-8 h-8 text-[#102c4c] animate-spin" />
              <p className="font-[family-name:var(--font-lato)] text-sm text-[#4c6577]">
                Loading trip reviews...
              </p>
            </div>
          )}

          {/* Error State */}
          {reviewsQuery.isError && !reviewsQuery.isLoading && (
            <div className="bg-white rounded-[24px] p-16 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-red-100 flex flex-col items-center justify-center gap-3">
              <FiAlertCircle className="w-8 h-8 text-red-400" />
              <p className="font-[family-name:var(--font-lato)] text-sm text-[#4c6577]">
                Failed to load trip reviews from API.
              </p>
            </div>
          )}

          {/* Empty State */}
          {!reviewsQuery.isLoading && !reviewsQuery.isError && filtered.length === 0 && (
            <div className="bg-white rounded-[24px] sm:rounded-[28px] p-10 sm:p-16 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-[#102c4c]/5 text-[#102c4c] flex items-center justify-center mb-4">
                <FiMessageSquare className="w-8 h-8 text-[#102c4c]" />
              </div>
              <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#102c4c]">
                {searchQuery || ratingFilter !== "all" || selectedTripId !== "all"
                  ? "No Matching Trip Reviews"
                  : "No Trip Reviews Found"}
              </h2>
              <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#4c6577] max-w-md mt-2">
                {searchQuery || ratingFilter !== "all" || selectedTripId !== "all"
                  ? "Try adjusting your search criteria, excursion filter, or rating level."
                  : "Traveler ratings and feedback submitted on excursion pages will appear here."}
              </p>
            </div>
          )}

          {/* Reviews List */}
          {!reviewsQuery.isLoading && !reviewsQuery.isError && filtered.length > 0 && (
            <div className="bg-white rounded-[24px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 overflow-hidden">
              <div className="p-5 border-b border-[#102c4c]/10 flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-bold text-[#102c4c]">
                  Verified Trip Reviews
                </h2>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#f7fcfd] text-[#102c4c] border border-[#102c4c]/10">
                  {filtered.length} Reviews
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-2">
                {filtered.map((item) => (
                  <TripReviewCard
                    key={item.id}
                    item={item}
                    isDeleting={deleteMutation.isPending}
                    onDelete={(target) => setDeleteTarget(target)}
                  />
                ))}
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
        title="Delete Trip Review"
        description={
          deleteTarget
            ? `Are you sure you want to delete the review for "${deleteTarget.tripName || "Trip"}" by ${deleteTarget.firstName} ${deleteTarget.lastName}? This action cannot be undone.`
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
