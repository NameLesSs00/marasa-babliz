"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Dictionary } from "@/features/i18n/i18nConfig";

interface TripOnContactNoticeProps {
  whatsappUrl: string;
  fallbackHref: string;
  dict: Dictionary["tripDetails"];
}

export default function TripOnContactNotice({
  whatsappUrl,
  fallbackHref,
  dict,
}: TripOnContactNoticeProps) {
  return (
    <div className="p-3.5 rounded-2xl bg-[#f7fcfd] border border-[#e1f6fa]/40 space-y-2.5">
      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#102c4c] text-white text-[11px] font-bold">
        {dict.priceOnContact || "Price available on contact"}
      </span>
      <p className="text-xs text-[#102c4c]/85 leading-relaxed">
        {dict.whatsappFullPriceNotice ||
          "Please contact us on WhatsApp to know the full price."}
      </p>
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-2"
        >
          <FaWhatsapp className="w-4 h-4" />
          <span>{dict.contactOnWhatsapp || "Contact on WhatsApp"}</span>
        </a>
      )}
      {!whatsappUrl && (
        <Link
          href={fallbackHref}
          className="w-full py-2.5 px-4 rounded-xl bg-[#102c4c] hover:bg-[#0c5675] text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
        >
          <span>Contact Us</span>
        </Link>
      )}
    </div>
  );
}
