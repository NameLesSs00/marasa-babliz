"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiHelpCircle, FiMinus, FiPlus } from "react-icons/fi";
import { LuWaves } from "react-icons/lu";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useFaqList } from "@/features/faq/useFaq";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { QuestionItem } from "@/models/question";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function FaqSection() {
  const { locale } = useLocale();
  const shouldReduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const backendLang = localeToBackendLanguage(locale).toLowerCase();
  const { data, isLoading, isError } = useFaqList(
    { PageNumber: 1, PageSize: 5 },
    backendLang
  );
  const questions = (data?.data ?? [])
    .filter((question: QuestionItem) =>
      Boolean(question.text?.trim() && question.answer?.trim())
    )
    .slice(0, 5);

  return (
    <section id="faq" className="relative overflow-hidden bg-white py-16 sm:py-[100px]">
      {/* Offset Corner Background Icons */}
      <FiHelpCircle
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute top-6 -right-4 z-0 h-14 w-14 rotate-12 select-none text-[#1692a4]/16 sm:top-10 sm:right-10 sm:h-20 sm:w-20"
      />
      <LuWaves
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute -bottom-6 -left-6 z-0 h-24 w-24 -rotate-12 select-none text-[#087ea5]/14 sm:bottom-2 sm:left-6 sm:h-32 sm:w-32"
      />

      <div className="relative z-10 mx-auto grid w-[calc(100%-36px)] max-w-[1240px] grid-cols-1 items-start gap-8 md:w-[calc(100%-56px)] lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 xl:w-[calc(100%-112px)]">
        <div className="relative">
          <p className="mb-[15px] flex items-center gap-[10px] font-[family-name:var(--font-lato)] text-xs font-extrabold uppercase tracking-[0.15em] text-[#087ea5]">
            <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#e1f6fa]" />
            <span>FAQs</span>
          </p>
          <h2 className="font-[family-name:var(--font-lato)] text-[35px] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#102c4c] sm:text-[42px] lg:text-[49px]">
            Before you
            <br />
            take the plunge.
          </h2>
          <p className="mt-[15px] max-w-sm font-[family-name:var(--font-lato)] text-[16px] leading-[1.65] text-[#51697c] sm:text-[17px]">
            Answers to common questions about diving and snorkeling in Marsa Alam.
          </p>
          <div className="mt-7 max-w-sm rounded-[14px] bg-[#eaf4f0] px-[30px] py-[28px]">
            <h3 className="font-[family-name:var(--font-lato)] text-[22px] font-bold tracking-[-0.03em] text-[#102c4c]">
              Still have questions?
            </h3>
            <p className="mt-3 mb-4 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#4c6577]">
              Tell us about the trip you have in mind.
            </p>
            <Link
              href={`/${locale}/faqs`}
              className="inline-flex min-h-[54px] items-center gap-3 rounded-full bg-[#087ea5] px-[25px] py-[14px] font-[family-name:var(--font-lato)] text-[15px] font-bold text-white transition hover:brightness-95"
            >
              <span>View all FAQs</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="border-t border-[#DBE8ED]">
          {isLoading && <FaqSkeleton />}
          {!isLoading && isError && <FaqNotice message="Unable to load questions at this time." />}
          {!isLoading && !isError && questions.length === 0 && <FaqNotice message="No questions have been added yet. Please contact us for help planning your trip." />}
          {!isLoading && !isError && questions.map((question, index) => (
            <FaqItem
              key={question.id}
              question={question}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              index={index}
              shouldReduce={shouldReduce}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface FaqItemProps {
  question: QuestionItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
  shouldReduce: boolean | null;
}

function FaqItem({ question, isOpen, onToggle, index, shouldReduce }: FaqItemProps) {
  return (
    <motion.article
      initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
      whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: shouldReduce ? 0 : index * 0.05, ease: BRAND_EASE }}
      className="border-b border-[#DBE8ED]"
    >
      <button type="button" onClick={onToggle} aria-expanded={isOpen} className="group flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-5 py-5 text-left">
        <span className="font-[family-name:var(--font-lato)] text-[17px] font-semibold text-[#102c4c] transition group-hover:text-[#087ea5] sm:text-[18px]">
          {question.text}
        </span>
        <motion.span
          animate={shouldReduce ? undefined : { rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: BRAND_EASE }}
          className="inline-flex shrink-0"
        >
          {isOpen ? <FiMinus className="h-6 w-6 shrink-0 text-[#087ea5]" /> : <FiPlus className="h-6 w-6 shrink-0 text-[#087ea5]" />}
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="faq-answer"
            initial={shouldReduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: shouldReduce ? 0.1 : 0.48, ease: BRAND_EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 pr-9 font-[family-name:var(--font-lato)] text-[15px] leading-[1.65] text-[#4c6577]">
              {question.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

function FaqSkeleton() {
  return <div className="space-y-0">{[1, 2, 3, 4].map((index) => <div key={index} className="flex min-h-[76px] items-center border-b border-[#DBE8ED]"><div className="h-4 w-3/4 animate-pulse rounded bg-[#DBE8ED]" /></div>)}</div>;
}

function FaqNotice({ message }: { message: string }) {
  return <p className="border-b border-[#DBE8ED] py-7 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#4C6577]">{message}</p>;
}
