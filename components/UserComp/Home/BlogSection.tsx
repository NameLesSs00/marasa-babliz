"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiBookOpen, FiRefreshCw } from "react-icons/fi";
import { LuCompass, LuWaves } from "react-icons/lu";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useBlogsQuery } from "@/features/blogs/useBlogs";
import BlogCard from "@/components/UserComp/Blog/BlogCard";
import {
  HOME_TRANSITION,
  HOME_VIEWPORT,
  homeStaggerTransition,
} from "@/shared/utils/homeMotion";

export default function BlogSection() {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const copy = dict.homePage.blog;
  const { data: blogs = [], isLoading, isError, refetch } = useBlogsQuery({
    PageNumber: 1,
    PageSize: 3,
    language: locale,
  });

  return (
    <section
      id="blog"
      className="relative w-full overflow-hidden bg-[#f1fafb] py-16 sm:py-20 lg:py-[100px]"
      style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
    >
      {/* Offset Corner Background Icons */}
      <LuWaves
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute top-4 -right-4 z-0 h-14 w-14 -rotate-6 select-none text-[#1692a4]/18 sm:top-8 sm:right-10 sm:h-20 sm:w-20"
      />
      <LuCompass
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute -bottom-6 -left-6 z-0 h-24 w-24 -rotate-12 select-none text-[#087ea5]/14 sm:bottom-2 sm:left-6 sm:h-32 sm:w-32"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={HOME_VIEWPORT}
          transition={HOME_TRANSITION}
          className="mb-8 flex flex-col justify-between gap-6 sm:mb-11 sm:flex-row sm:items-end"
        >
          <div className="max-w-[760px]">
            <p className="mb-[15px] flex items-center gap-[10px] text-xs font-extrabold uppercase tracking-[0.15em] text-[#087ea5]">
              <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#e1f6fa]" />
              <span>{copy.eyebrow}</span>
            </p>
            <h2
              className="text-[35px] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#102c4c] sm:text-[42px] lg:text-[49px]"
              style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
            >
              {copy.heading}
            </h2>
            <p className="mt-[15px] max-w-[650px] text-[16px] leading-[1.65] text-[#51697c] sm:text-[17px]">
              {copy.subtitle}
            </p>
          </div>

          <Link
            href={`/${locale}/journal`}
            className="hidden min-h-[48px] shrink-0 items-center justify-center gap-3 self-start rounded-full border border-[#b5d5e0] bg-white/50 px-6 py-3 text-[15px] font-bold text-[#076b8b] transition hover:bg-white sm:inline-flex sm:self-auto"
          >
            <span>{copy.readAll}</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

        {isLoading ? (
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="min-h-[470px] animate-pulse overflow-hidden rounded-2xl border border-[#e3e9e2] bg-white"
              >
                <div className="h-[240px] bg-[#e7e9e7]" />
                <div className="space-y-4 p-5 sm:px-[22px] sm:pt-5">
                  <div className="h-3 w-1/3 rounded bg-[#e7e9e7]" />
                  <div className="h-7 w-4/5 rounded bg-[#e7e9e7]" />
                  <div className="h-4 w-full rounded bg-[#eef0ee]" />
                  <div className="h-4 w-3/4 rounded bg-[#eef0ee]" />
                </div>
              </div>
            ))}
          </div>
        ) : isError && blogs.length === 0 ? (
          <div
            role="alert"
            className="rounded-2xl border border-[#e3e9e2] bg-white/75 px-6 py-12 text-center"
          >
            <h3 className="text-xl font-bold text-[#102c4c]">
              {dict.blog.states.errorTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-[15px] leading-[1.65] text-[#4c6577]">
              {dict.blog.states.errorDescription}
            </p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#087ea5] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#076b8b]"
            >
              <FiRefreshCw className="h-4 w-4" aria-hidden="true" />
              {dict.blog.states.retry}
            </button>
          </div>
        ) : blogs.length > 0 ? (
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs.slice(0, 3).map((post, index) => (
              <motion.div
                key={post.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={HOME_VIEWPORT}
                transition={homeStaggerTransition(index, 0.08)}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="h-full"
              >
                <BlogCard post={post} index={index} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#e3e9e2] bg-white/75 px-6 py-12 text-center">
            <FiBookOpen
              className="mx-auto mb-4 h-8 w-8 text-[#087ea5]"
              aria-hidden="true"
            />
            <h3 className="text-xl font-bold text-[#102c4c]">
              {copy.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-[15px] leading-[1.65] text-[#4c6577]">
              {copy.emptyDescription}
            </p>
          </div>
        )}

        <div className="mt-8 sm:hidden">
          <Link
            href={`/${locale}/journal`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#b5d5e0] bg-white/50 px-7 py-3.5 text-[15px] font-bold text-[#076b8b] transition hover:bg-white"
          >
            <span>{copy.readAll}</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

    </section>
  );
}
