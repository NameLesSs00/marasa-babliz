"use client";

import React from "react";
import { FiCalendar, FiMapPin, FiUsers } from "react-icons/fi";
import { MdFlight } from "react-icons/md";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface FlightBookingSuccessCardProps {
  id: string;
  departureAirport: string;
  arrivalAirport: string;
  departureDate: string;
  returnDate?: string;
  passengersCount: string;
}

export default function FlightBookingSuccessCard({
  id,
  departureAirport,
  arrivalAirport,
  departureDate,
  returnDate,
  passengersCount,
}: FlightBookingSuccessCardProps) {
  const { dictionary } = useLocale();
  const t = dictionary.flightsPage;

  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 shadow-sm border border-[#dbe8ed] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#102c4c] text-white flex items-center justify-center shrink-0">
            <MdFlight className="w-5 h-5 text-[#087ea5] rotate-45" />
          </div>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#087ea5]">
              {t.heroEyebrow}
            </span>
            <h3 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-bold text-[#102c4c]">
              {departureAirport} → {arrivalAirport}
            </h3>
          </div>
        </div>

        {id && (
          <span className="px-3 py-1 rounded-full bg-[#f7fcfd] border border-[#dbe8ed] text-xs font-bold text-[#102c4c]">
            Ref #{id}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="p-3.5 rounded-xl bg-[#f7fcfd] border border-[#dbe8ed]/60">
          <div className="flex items-center gap-1.5 text-[#102c4c]/60 font-bold uppercase tracking-wider text-[10px] mb-1">
            <FiMapPin className="w-3.5 h-3.5 text-[#087ea5]" />
            <span>{t.step2Title}</span>
          </div>
          <p className="font-bold text-[#102c4c]">
            {departureAirport} → {arrivalAirport}
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#f7fcfd] border border-[#dbe8ed]/60">
          <div className="flex items-center gap-1.5 text-[#102c4c]/60 font-bold uppercase tracking-wider text-[10px] mb-1">
            <FiCalendar className="w-3.5 h-3.5 text-[#087ea5]" />
            <span>{t.dateLabel}</span>
          </div>
          <p className="font-bold text-[#102c4c]">
            {departureDate}
            {returnDate ? ` • ${returnDate}` : ""}
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#f7fcfd] border border-[#dbe8ed]/60">
          <div className="flex items-center gap-1.5 text-[#102c4c]/60 font-bold uppercase tracking-wider text-[10px] mb-1">
            <FiUsers className="w-3.5 h-3.5 text-[#087ea5]" />
            <span>{t.manifestSummary}</span>
          </div>
          <p className="font-bold text-[#102c4c]">
            {passengersCount}{" "}
            {Number(passengersCount) === 1
              ? t.passengerCountSingular
              : t.passengerCountPlural}
          </p>
        </div>
      </div>
    </div>
  );
}
