"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";
import { QuestionItem } from "@/models/question";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FaqAccordionItemProps {
  item: QuestionItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FaqAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}: FaqAccordionItemProps) {
  const reduced = useReducedMotion();

  const itemVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-48px" },
    transition: {
      duration: reduced ? 0.1 : 0.4,
      delay: reduced ? 0 : Math.min(index, 6) * 0.05,
      ease: EASE,
    },
  };

  const answerVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: reduced ? 0.1 : 0.42,
        ease: EASE,
      },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: reduced ? 0.1 : 0.48,
        ease: EASE,
      },
    },
  };

  return (
    <motion.div
      {...itemVariant}
      className={`overflow-hidden rounded-[20px] border bg-white transition-all duration-300 ${
        isOpen
          ? "border-[#9cd5e5] shadow-[0_12px_30px_rgba(8,125,165,0.08)]"
          : "border-[#dbe8ed] shadow-[0_4px_14px_rgba(16,44,76,0.04)] hover:border-[#b5d5e0]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-6"
      >
        <span className="font-[family-name:var(--font-lato)] text-[17px] font-bold leading-snug text-[#102c4c] transition-colors group-hover:text-[#087ea5] sm:text-[19px]">
          {item.text}
        </span>

        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: reduced ? 0.1 : 0.4, ease: EASE }}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
            isOpen
              ? "border-[#087ea5] bg-[#087ea5] text-white"
              : "border-[#c9e4ed] bg-[#f2fafd] text-[#087ea5] group-hover:border-[#087ea5]"
          }`}
        >
          {isOpen ? (
            <FiMinus className="h-4 w-4" />
          ) : (
            <FiPlus className="h-4 w-4" />
          )}
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            variants={reduced ? undefined : answerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="overflow-hidden"
          >
            <div className="border-t border-[#e8f1f5] px-5 pt-4 pb-6 sm:px-6">
              <p className="font-[family-name:var(--font-lato)] text-[15px] leading-[1.7] text-[#4c6577]">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
