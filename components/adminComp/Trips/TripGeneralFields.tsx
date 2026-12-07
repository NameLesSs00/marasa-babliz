"use client";

import { DestinationApiItem } from "@/models/destination";
import { TripTypeItem } from "@/models/tripType";
import { FaCar } from "react-icons/fa";
import { FiAlertCircle } from "react-icons/fi";
import {
  DurationTypeEnum,
  DURATION_TYPE_OPTIONS,
  TripCategoryEnum,
  TRIP_CATEGORY_OPTIONS,
} from "@/models/trip";
import TripAvailableDaysSelector from "./TripAvailableDaysSelector";

interface TripGeneralFieldsProps {
  destinationId: number;
  onDestinationChange: (val: number) => void;
  tripTypeId: number;
  onTripTypeChange: (val: number) => void;
  category: TripCategoryEnum;
  timeFrom: string;
  onTimeFromChange: (val: string) => void;
  durationValue: number;
  onDurationValueChange: (val: number) => void;
  durationType: DurationTypeEnum;
  onDurationTypeChange: (val: DurationTypeEnum) => void;
  adultPrice: number;
  onAdultPriceChange: (val: number) => void;
  childPrice: number;
  onChildPriceChange: (val: number) => void;
  infPrice: number;
  onInfPriceChange: (val: number) => void;
  availabilityDayNo: number[];
  onAvailabilityDayToggle: (dayNo: number) => void;
  onSelectAllDaysToggle: (selectAll: boolean) => void;
  destinations: DestinationApiItem[];
  tripTypes: TripTypeItem[];
  timeFromError?: string | null;
  daysError?: string | null;
}

export default function TripGeneralFields({
  destinationId,
  onDestinationChange,
  tripTypeId,
  onTripTypeChange,
  category,
  timeFrom,
  onTimeFromChange,
  durationValue,
  onDurationValueChange,
  durationType,
  onDurationTypeChange,
  adultPrice,
  onAdultPriceChange,
  childPrice,
  onChildPriceChange,
  infPrice,
  onInfPriceChange,
  availabilityDayNo,
  onAvailabilityDayToggle,
  onSelectAllDaysToggle,
  destinations,
  tripTypes,
  timeFromError,
  daysError,
}: TripGeneralFieldsProps) {
  return (
    <div className="space-y-4">
      {/* Destination & Trip Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]">
            Destination *
          </label>
          <select
            required
            value={destinationId || ""}
            onChange={(e) => onDestinationChange(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm text-[#102c4c] font-medium focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c] cursor-pointer"
          >
            <option value="" disabled>Select Destination</option>
            {destinations.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]">
            Trip Type *
          </label>
          <select
            required
            value={tripTypeId || ""}
            onChange={(e) => onTripTypeChange(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm text-[#102c4c] font-medium focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c] cursor-pointer"
          >
            <option value="" disabled>Select Trip Type</option>
            {tripTypes.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Category & Time From */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]">
            Category
          </label>
          {category === TripCategoryEnum.Private ? (
            <div
              role="status"
              className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs font-semibold text-amber-900"
            >
              Private (legacy record; category and pricing are preserved)
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {TRIP_CATEGORY_OPTIONS.map((option) => (
                <div
                  key={option.value}
                  aria-label={`Category: ${option.label}`}
                  className="rounded-xl border border-[#102c4c] bg-[#102c4c] px-3 py-2 text-center text-xs font-bold uppercase tracking-wider text-white"
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]">
            Time From <span className="text-red-500">*</span>
          </label>
          <input
            type="time"
            required
            value={timeFrom}
            onChange={(e) => onTimeFromChange(e.target.value)}
            className={`w-full px-3.5 py-2 rounded-xl border text-xs sm:text-sm text-[#102c4c] font-medium focus:outline-none focus:ring-2 ${
              timeFromError
                ? "border-red-400 bg-red-50/50 focus:ring-red-200 focus:border-red-500"
                : "border-gray-200 bg-[#f7fcfd]/50 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
            }`}
          />
          {timeFromError && (
            <p className="text-xs font-medium text-red-600 flex items-center gap-1 mt-1">
              <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{timeFromError}</span>
            </p>
          )}
        </div>
      </div>

      {/* Duration Value & Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]">
            Duration Value *
          </label>
          <input
            type="number"
            min="1"
            required
            value={durationValue || ""}
            onChange={(e) => onDurationValueChange(Number(e.target.value))}
            placeholder="e.g. 8 or 2"
            className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm text-[#102c4c] font-medium focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]">
            Duration Unit
          </label>
          <div className="grid grid-cols-2 gap-2">
            {DURATION_TYPE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onDurationTypeChange(opt.value)}
                className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition border cursor-pointer ${
                  durationType === opt.value
                    ? "bg-[#102c4c] text-white border-[#102c4c]"
                    : "bg-[#f7fcfd]/60 text-[#102c4c] border-gray-200 hover:bg-gray-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing (Adult, Child, Infant) */}
      {category === TripCategoryEnum.Private ? (
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs text-[#102c4c] space-y-1">
          <div className="flex items-center gap-2 font-bold text-amber-900">
            <FaCar className="w-4 h-4 text-[#087ea5]" />
            <span>Private Excursion Base Pricing (€0)</span>
          </div>
          <p className="text-[11px] text-amber-800/80 leading-relaxed">
            Base adult, child, and infant prices are automatically set to €0. The total booking price for private excursions is calculated from attached Services plus Private Vehicle Transfer pricing based on passenger count.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#102c4c]">
              Adult (€) *
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={adultPrice}
              onChange={(e) => onAdultPriceChange(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm text-[#102c4c] font-bold focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#102c4c]">
              Child (€)
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={childPrice}
              onChange={(e) => onChildPriceChange(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm text-[#102c4c] font-medium focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#102c4c]">
              Infant (€)
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={infPrice}
              onChange={(e) => onInfPriceChange(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm text-[#102c4c] font-medium focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
            />
          </div>
        </div>
      )}
      <p className="text-[11px] font-medium leading-relaxed text-amber-800">
        If the adult price is €0, this excursion will be shown as “Price on
        contact” to customers.
      </p>

      {/* Available Days */}
      <TripAvailableDaysSelector
        availabilityDayNo={availabilityDayNo}
        onAvailabilityDayToggle={onAvailabilityDayToggle}
        onSelectAllDaysToggle={onSelectAllDaysToggle}
        daysError={daysError}
      />
    </div>
  );
}
