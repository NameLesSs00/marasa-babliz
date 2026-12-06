"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiHelpCircle, FiAlertCircle, FiSearch } from "react-icons/fi";
import { Dictionary } from "@/features/i18n/i18nConfig";

const EASE = [0.22, 1, 0.36, 1] as const;

interface LoadingStateProps {
  count?: number;
}

interface ErrorStateProps {
  dict: Dictionary["faq"]["content"];
}

interface EmptyStateProps {
  dict: Dictionary["faq"]["content"];
  locale: string;
}

interface NoResultsStateProps {
  dict: Dictionary["faq"]["content"];
}

export function LoadingState({ count = 6 }: LoadingStateProps) {
  const reduced = useReducedMotion();

  const skeletonVariant = (i: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0.1 : 0.3,
      delay: reduced ? 0 : i * 0.05,
      ease: EASE,
    },
  });

  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          {...skeletonVariant(i)}
          className="rounded-[20px] border border-[#dbe8ed] bg-white p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 space-y-3">
              <div className="h-5 w-3/4 animate-pulse rounded-lg bg-[#e5f6fb]" />
              <div className="h-4 w-1/2 animate-pulse rounded-lg bg-[#f0f7fa]" />
            </div>
            <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-[#e5f6fb]" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function ErrorState({ dict }: ErrorStateProps) {
  const reduced = useReducedMotion();

  const containerVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0.15 : 0.45, ease: EASE },
  };

  return (
    <motion.div
      {...containerVariant}
      className="rounded-[22px] border border-red-100 bg-white p-10 text-center shadow-sm sm:p-14"
    >
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
        <FiAlertCircle className="h-8 w-8" />
      </div>
      <h2 className="font-[family-name:var(--font-lato)] text-2xl font-bold text-[#102c4c] sm:text-3xl">
        {dict.errorTitle}
      </h2>
      <p className="mx-auto mt-2 max-w-md font-[family-name:var(--font-lato)] text-sm text-[#4c6577]">
        {dict.errorDescription}
      </p>
    </motion.div>
  );
}

export function EmptyState({ dict, locale }: EmptyStateProps) {
  const reduced = useReducedMotion();

  const containerVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0.15 : 0.45, ease: EASE },
  };

  return (
    <motion.div
      {...containerVariant}
      className="rounded-[22px] border border-[#dbe8ed] bg-white p-12 text-center shadow-sm sm:p-16"
    >
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e6f9fb] text-[#087ea5]">
        <FiHelpCircle className="h-8 w-8" />
      </div>
      <h2 className="font-[family-name:var(--font-lato)] text-2xl font-bold text-[#102c4c] sm:text-3xl">
        {dict.emptyTitle}
      </h2>
      <p className="mx-auto mt-2 mb-6 max-w-md font-[family-name:var(--font-lato)] text-sm text-[#4c6577]">
        {dict.emptyDescription}
      </p>
      <Link
        href={`/${locale}/get-in-touch`}
        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#087ea5] px-7 py-3 font-[family-name:var(--font-lato)] text-sm font-bold text-white transition hover:brightness-95"
      >
        {dict.contactSupport}
      </Link>
    </motion.div>
  );
}

export function NoResultsState({ dict }: NoResultsStateProps) {
  const reduced = useReducedMotion();

  const containerVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0.15 : 0.4, ease: EASE },
  };

  return (
    <motion.div
      {...containerVariant}
      className="rounded-[22px] border border-[#dbe8ed] bg-white p-10 text-center shadow-sm sm:p-12"
    >
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1fafb] text-[#087ea5]">
        <FiSearch className="h-7 w-7" />
      </div>
      <h3 className="font-[family-name:var(--font-lato)] text-xl font-bold text-[#102c4c] sm:text-2xl">
        {dict.noResultsTitle}
      </h3>
      <p className="mx-auto mt-2 max-w-md font-[family-name:var(--font-lato)] text-sm text-[#4c6577]">
        {dict.noResultsDescription}
      </p>
    </motion.div>
  );
}
