"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  FiCalendar,
  FiCompass,
  FiCreditCard,
  FiMapPin,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface TripBookingSuccessCardProps {
  tripTitle?: string;
  isPrivate?: boolean;
  travelDate?: string;
  travelersCount?: number | string;
  pickupLocation?: string;
  tripsCount?: number | string;
  totalAmount?: string;
  onContact?: boolean;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TripBookingSuccessCard({
  tripTitle = "",
  isPrivate = false,
  travelDate,
  travelersCount = 1,
  pickupLocation = "",
  tripsCount = 1,
  totalAmount,
  onContact = false,
}: TripBookingSuccessCardProps) {
  const { dictionary: dict } = useLocale();
  const shouldReduce = useReducedMotion();
  const t = dict.bookingSuccess.trip;

  const travelersText = t.travelers.replace("{count}", String(travelersCount));
  const numericTripsCount = Number(tripsCount) || 1;
  const displayTitle =
    numericTripsCount > 1
      ? `${tripTitle} (+${numericTripsCount - 1} more excursion${numericTripsCount > 2 ? "s" : ""})`
      : tripTitle || "Red Sea Excursion";

  const badgeLabel =
    numericTripsCount > 1
      ? `${numericTripsCount} Excursions Booked`
      : isPrivate
        ? t.badgePrivate
        : t.badgeGroup;

  const numFullTotal = Number(totalAmount || 0);
  const totalDisplay =
    numFullTotal > 0
      ? onContact
        ? `€${numFullTotal.toFixed(0)} + Contact`
        : `€${numFullTotal.toFixed(2)}`
      : onContact
        ? "On Contact"
        : "Registered";

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: 0.15, ease: BRAND_EASE }}
      className="space-y-6 rounded-3xl border border-[#d6eaf0] bg-white p-6 font-[family-name:var(--font-lato)] shadow-xs sm:p-8"
    >
      {/* Card Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#102c4c] text-[#e1f6fa] shadow-xs">
            <FiCompass className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4c6577]">
                {t.eyebrow}
              </span>
              <span className="rounded-full bg-[#e1f6fa] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#102c4c]">
                {badgeLabel}
              </span>
            </div>
            <h2 className="mt-0.5 truncate font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c] sm:text-3xl">
              {displayTitle}
            </h2>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#d6eaf0] bg-[#f7fcfd] px-3.5 py-1.5 text-xs font-bold text-[#087ea5] sm:self-auto">
          <FiCreditCard className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Pay on Arrival</span>
        </span>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1 rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-4">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#4c6577]">
            <FiCalendar className="h-3.5 w-3.5 text-[#087ea5]" />
            <span>{t.departureDate}</span>
          </div>
          <p className="truncate text-sm font-bold text-[#102c4c]">
            {travelDate || "Confirmed"}
          </p>
        </div>

        <div className="space-y-1 rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-4">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#4c6577]">
            <FiUsers className="h-3.5 w-3.5 text-[#087ea5]" />
            <span>{t.groupSize}</span>
          </div>
          <p className="text-sm font-bold text-[#102c4c]">{travelersText}</p>
        </div>

        <div className="space-y-1 rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-4">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#4c6577]">
            <FiMapPin className="h-3.5 w-3.5 text-[#087ea5]" />
            <span>{t.pickupLocation}</span>
          </div>
          <p className="truncate text-sm font-bold text-[#102c4c]">
            {pickupLocation || "Hotel Lobby"}
          </p>
        </div>

        <div className="space-y-1 rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-4">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#4c6577]">
            <FiCreditCard className="h-3.5 w-3.5 text-[#087ea5]" />
            <span>Total (On Arrival)</span>
          </div>
          <p className="truncate text-sm font-bold text-[#102c4c]">
            {totalDisplay}
          </p>
        </div>
      </div>

      {/* Pickup Instructions */}
      <div className="space-y-2 rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102c4c]">
          <FiShield className="h-4 w-4 text-[#087ea5]" />
          <span>{t.hotelPickup}</span>
        </div>
        <p className="text-xs leading-relaxed text-[#4c6577] sm:text-sm">
          {t.note}
        </p>
      </div>
    </motion.div>
  );
}
