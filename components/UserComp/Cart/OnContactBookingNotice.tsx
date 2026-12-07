"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FiAlertCircle } from "react-icons/fi";

interface OnContactBookingNoticeProps {
  whatsappUrl: string;
  fallbackHref: string;
  returnHref: string;
  contactLabel: string;
}

export default function OnContactBookingNotice({
  whatsappUrl,
  fallbackHref,
  returnHref,
  contactLabel,
}: OnContactBookingNoticeProps) {
  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white p-6 sm:p-8 shadow-[0px_12px_32px_0px_#102c4c1A] border border-amber-200 space-y-4 font-[family-name:var(--font-lato)]">
      <div className="flex items-start gap-3">
        <FiAlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c]">
            Full price confirmation required
          </h2>
          <p className="text-sm text-[#102c4c]/75">
            This itinerary includes a trip priced on contact. Send the trip, guest, date, and service details to our team before booking.
          </p>
        </div>
      </div>
      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
        >
          <FaWhatsapp className="w-4 h-4" />
          <span>{contactLabel}</span>
        </a>
      ) : (
        <Link
          href={returnHref}
          className="w-full py-3.5 px-4 rounded-xl bg-[#102c4c] hover:bg-[#0c5675] text-white font-bold text-sm transition-colors flex items-center justify-center"
        >
          Contact Us
        </Link>
      )}
      <Link
        href={fallbackHref}
        className="block text-center text-sm font-semibold text-[#087ea5] hover:underline"
      >
        Return to cart
      </Link>
    </div>
  );
}
