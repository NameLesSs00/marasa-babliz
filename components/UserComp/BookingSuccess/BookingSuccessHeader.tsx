"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface BookingSuccessHeaderProps {
  guestName?: string;
  bookingType: string;
  bookingId?: string;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const badgeVariants: Variants = {
  hidden: { scale: 0.75, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      duration: 0.45,
    },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      delay: 0.12,
      ease: BRAND_EASE,
    },
  },
};

export default function BookingSuccessHeader({
  guestName,
  bookingType,
  bookingId,
}: BookingSuccessHeaderProps) {
  const { dictionary: dict } = useLocale();
  const shouldReduce = useReducedMotion();
  const tHeader = dict.bookingSuccess.header;

  const getReadableType = () => {
    switch (bookingType.toLowerCase()) {
      case "hotel":
        return tHeader.hotelSecured;
      case "diving":
        return tHeader.divingSecured;
      case "trip":
        return tHeader.tripSecured;
      case "transfer":
        return tHeader.transferSecured;
      default:
        return tHeader.generalSecured;
    }
  };

  const greeting = guestName
    ? tHeader.thankYouGuest.replace("{name}", guestName)
    : tHeader.thankYou;

  return (
    <div className="mx-auto max-w-2xl space-y-4 text-center font-[family-name:var(--font-lato)]">
      {/* Animated Checkmark Badge */}
      <motion.div
        variants={shouldReduce ? undefined : badgeVariants}
        initial="hidden"
        animate="visible"
        className="inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#087ea5]/30 bg-[#e1f6fa] text-[#087ea5] shadow-xs"
      >
        <FiCheck className="h-9 w-9 stroke-[2.5]" />
      </motion.div>

      <motion.div
        variants={shouldReduce ? undefined : textVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087ea5]">
            {getReadableType()}
          </span>
          {bookingId && (
            <span className="rounded-full border border-[#d6eaf0] bg-white px-3 py-0.5 text-xs font-bold text-[#102c4c]">
              Ref #{bookingId}
            </span>
          )}
        </div>

        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight text-[#102c4c] sm:text-4xl lg:text-5xl">
          {tHeader.title}
        </h1>

        <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#4c6577] sm:text-base">
          {greeting} {tHeader.description}
        </p>
      </motion.div>
    </div>
  );
}
