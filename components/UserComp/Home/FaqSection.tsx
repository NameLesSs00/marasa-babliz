"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiMinus, FiPlus } from "react-icons/fi";
import { GiSeaTurtle } from "react-icons/gi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useFaqList } from "@/features/faq/useFaq";
import { QuestionItem } from "@/models/question";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function FaqSection() {
  const { locale } = useLocale();
  const shouldReduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { data, isLoading, isError } = useFaqList(
    { PageNumber: 1, PageSize: 50 },
    "en"
  );
  const questions = (data?.data ?? []).filter(
    (question: QuestionItem) => Boolean(question.text?.trim() && question.answer?.trim())
  );

  return (
    <section id="faq" className="relative overflow-hidden bg-[#FFF6E8] py-16 sm:py-20 lg:py-24">
      <div className="relative mx-auto grid w-[calc(100%_-_36px)] max-w-[1320px] grid-cols-1 gap-10 lg:w-[calc(100%_-_56px)] lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <div className="relative">
          <p className="flex items-center gap-2 font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.2em] text-[#087EA5]">
            <span className="h-px w-6 bg-[#087EA5]" /> FAQs
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-4xl font-bold leading-[0.96] text-[#102C4C] sm:text-5xl lg:text-6xl">
            Before you take the plunge.
          </h2>
          <p className="mt-5 max-w-sm font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#4C6577] sm:text-base">
            Answers to common questions about planning your next Egypt adventure.
          </p>
          <div className="mt-7 max-w-sm rounded-[14px] bg-[#E7F8FA] p-7 sm:p-8">
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102C4C]">
              Still have questions?
            </h3>
            <p className="mt-2 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#4C6577]">
              Tell us about the trip you have in mind.
            </p>
            <Link
              href={`/${locale}/contact`}
              className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#087DA5] px-6 py-3 font-[family-name:var(--font-lato)] text-sm font-bold text-white transition hover:bg-[#075F7D]"
            >
              <span>Ask about a trip</span>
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
      <GiSeaTurtle aria-hidden="true" className="pointer-events-none absolute bottom-7 left-10 hidden h-36 w-36 -rotate-12 text-[#1499AD]/25 xl:block" />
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
      <button type="button" onClick={onToggle} aria-expanded={isOpen} className="group flex min-h-[76px] w-full items-center justify-between gap-5 py-5 text-left">
        <span className="font-[family-name:var(--font-lato)] text-base font-bold text-[#102C4C] transition group-hover:text-[#087EA5] sm:text-lg">
          {question.text}
        </span>
        {isOpen ? <FiMinus className="h-6 w-6 shrink-0 text-[#087EA5]" /> : <FiPlus className="h-6 w-6 shrink-0 text-[#087EA5]" />}
      </button>
      {isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} transition={{ duration: 0.25, ease: BRAND_EASE }} className="overflow-hidden"><p className="max-w-2xl pb-6 pr-8 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#4C6577]">{question.answer}</p></motion.div>}
    </motion.article>
  );
}

function FaqSkeleton() {
  return <div className="space-y-0">{[1, 2, 3, 4].map((index) => <div key={index} className="flex min-h-[76px] items-center border-b border-[#DBE8ED]"><div className="h-4 w-3/4 animate-pulse rounded bg-[#DBE8ED]" /></div>)}</div>;
}

function FaqNotice({ message }: { message: string }) {
  return <p className="border-b border-[#DBE8ED] py-7 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#4C6577]">{message}</p>;
}
