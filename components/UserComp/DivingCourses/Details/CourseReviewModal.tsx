"use client";

import React, { useState } from "react";
import { FiX, FiStar } from "react-icons/fi";
import { toast } from "sonner";
import { useCreateDivingCourseReviewMutation } from "@/features/divingCourses/useDivingCourseReviews";

interface CourseReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseId: string;
  labels: {
    reviewModalTitle: string;
    reviewModalSubtitle: string;
    yourRating: string;
    fullName: string;
    email: string;
    phone: string;
    yourComment: string;
    commentPlaceholder: string;
    submitReview: string;
    submitting: string;
    reviewSuccessMessage: string;
    errorMessage: string;
  };
}

export default function CourseReviewModal({
  isOpen,
  onClose,
  courseId,
  labels,
}: CourseReviewModalProps) {
  const [rating, setRating] = useState(5);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");

  const createReviewMutation = useCreateDivingCourseReviewMutation(courseId);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !comment.trim()) {
      toast.error(labels.errorMessage);
      return;
    }

    createReviewMutation.mutate(
      {
        name: name.trim(),
        email: email.trim(),
        comment: comment.trim(),
        rating,
      },
      {
        onSuccess: () => {
          toast.success(labels.reviewSuccessMessage);
          setName("");
          setEmail("");
          setComment("");
          setRating(5);
          onClose();
        },
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl border border-slate-100">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
        >
          <FiX className="w-4 h-4" />
        </button>

        <div className="mb-6">
          <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#102c4c]">
            {labels.reviewModalTitle}
          </h3>
          <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#102c4c]/75 mt-1">
            {labels.reviewModalSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Rating Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c] mb-2">
              {labels.yourRating}
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 text-2xl transition-transform hover:scale-110 focus:outline-hidden"
                >
                  <FiStar
                    className={`w-6 h-6 ${
                      star <= rating
                        ? "fill-[#087ea5] text-[#087ea5]"
                        : "text-slate-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            placeholder={labels.fullName}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f7fcfd] text-sm text-[#102c4c] focus:outline-hidden focus:ring-2 focus:ring-[#087ea5]"
            required
          />

          <input
            type="email"
            placeholder={labels.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f7fcfd] text-sm text-[#102c4c] focus:outline-hidden focus:ring-2 focus:ring-[#087ea5]"
            required
          />

          <textarea
            rows={4}
            placeholder={labels.commentPlaceholder}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f7fcfd] text-sm text-[#102c4c] focus:outline-hidden focus:ring-2 focus:ring-[#087ea5]"
            required
          />

          <button
            type="submit"
            disabled={createReviewMutation.isPending}
            className="w-full py-3.5 rounded-full bg-[#102c4c] hover:bg-[#09395a] text-white font-semibold text-sm shadow-md transition-all duration-300 hover:scale-[1.01] disabled:opacity-60 cursor-pointer"
          >
            {createReviewMutation.isPending
              ? labels.submitting
              : labels.submitReview}
          </button>
        </form>
      </div>
    </div>
  );
}
