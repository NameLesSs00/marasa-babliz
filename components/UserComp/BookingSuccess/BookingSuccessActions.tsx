"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight, FiHome } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import {
  getWhatsAppDigits,
  useSiteSettings,
} from "@/features/settings/useSettings";

interface BookingSuccessActionsProps {
  bookingTitle?: string;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function BookingSuccessActions({
  bookingTitle,
}: BookingSuccessActionsProps) {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduce = useReducedMotion();
  const t = dict.bookingSuccess.actions;
  const settings = useSiteSettings();
  const conciergeDigits =
    getWhatsAppDigits(settings.whatsapp_concierge_number) ||
    getWhatsAppDigits(settings.whatsapp_number);

  const rawMessage = t.defaultInquiry.replace(
    "{title}",
    bookingTitle || "Red Sea Experience"
  );
  const encodedMessage = encodeURIComponent(rawMessage);
  const whatsAppUrl = conciergeDigits
    ? `https://wa.me/${conciergeDigits}?text=${encodedMessage}`
    : "";

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: 0.25, ease: BRAND_EASE }}
      className="flex flex-wrap items-center justify-center gap-3 pt-2 font-[family-name:var(--font-lato)] print:hidden"
    >
      <Link
        href={`/${locale}/trips`}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#102c4c] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#087ea5] sm:w-auto"
      >
        <span>Explore More Trips</span>
        <FiArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>

      {whatsAppUrl && (
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#20ba59] sm:w-auto"
        >
          <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
          <span>{t.chatWhatsApp}</span>
        </a>
      )}

      <Link
        href={`/${locale}`}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#d6eaf0] bg-white px-6 py-3 text-sm font-bold text-[#102c4c] transition hover:border-[#087ea5] hover:bg-[#e1f6fa]/40 sm:w-auto"
      >
        <FiHome className="h-4 w-4 text-[#087ea5]" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>
    </motion.div>
  );
}
