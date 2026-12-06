"use client";

import React from "react";
import { FiArrowRight, FiLoader } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface FlightContactStepProps {
  email: string;
  onEmailChange: (val: string) => void;
  phone: string;
  onPhoneChange: (val: string) => void;
  specialRequests: string;
  onSpecialRequestsChange: (val: string) => void;
  agreeTerms: boolean;
  onAgreeTermsChange: (val: boolean) => void;
  onClear: () => void;
  isSubmitting: boolean;
}

export default function FlightContactStep({
  email,
  onEmailChange,
  phone,
  onPhoneChange,
  specialRequests,
  onSpecialRequestsChange,
  agreeTerms,
  onAgreeTermsChange,
  onClear,
  isSubmitting,
}: FlightContactStepProps) {
  const { dictionary } = useLocale();
  const t = dictionary.flightsPage;

  return (
    <section className="bg-white rounded-[24px] p-6 sm:p-8 shadow-sm border border-[#dbe8ed] space-y-5">
      {/* Step Header */}
      <div className="flex items-start gap-3.5">
        <span className="w-7 h-7 rounded-full bg-[#102c4c] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
          4
        </span>
        <div>
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-[26px] font-bold text-[#102c4c] leading-tight">
            {t.step4Title}
          </h2>
          <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#102c4c]/65 mt-0.5">
            {t.step4Subtitle}
          </p>
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#102c4c]/70 mb-1.5">
            {t.emailLabel} *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder={t.emailPlaceholder}
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#dbe8ed] text-xs font-semibold text-[#102c4c] placeholder:text-[#102c4c]/35 focus:outline-hidden focus:ring-2 focus:ring-[#087ea5]"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#102c4c]/70 mb-1.5">
            {t.phoneLabel} *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder={t.phonePlaceholder}
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#dbe8ed] text-xs font-semibold text-[#102c4c] placeholder:text-[#102c4c]/35 focus:outline-hidden focus:ring-2 focus:ring-[#087ea5]"
          />
        </div>
      </div>

      {/* Special Requests */}
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#102c4c]/70 mb-1.5">
          {t.specialRequestsLabel}
        </label>
        <textarea
          rows={3}
          value={specialRequests}
          onChange={(e) => onSpecialRequestsChange(e.target.value)}
          placeholder={t.specialRequestsPlaceholder}
          className="w-full px-4 py-3 rounded-xl bg-white border border-[#dbe8ed] text-xs font-medium text-[#102c4c] placeholder:text-[#102c4c]/35 focus:outline-hidden focus:ring-2 focus:ring-[#087ea5] resize-y"
        />
      </div>

      {/* Consent Checkbox */}
      <label className="flex items-start gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          required
          checked={agreeTerms}
          onChange={(e) => onAgreeTermsChange(e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded accent-[#102c4c] cursor-pointer"
        />
        <span className="text-xs text-[#102c4c]/80 leading-relaxed">
          {t.agreeTerms}
        </span>
      </label>

      {/* Bottom Action Bar */}
      <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClear}
          disabled={isSubmitting}
          className="px-5 py-2.5 rounded-full border border-[#dbe8ed] bg-white text-xs font-bold text-[#102c4c] hover:bg-[#f7fcfd] transition-colors cursor-pointer"
        >
          {t.clearForm}
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#102c4c] hover:bg-[#09395a] text-white text-xs font-bold shadow-md transition-all hover:scale-[1.01] disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <FiLoader className="w-4 h-4 animate-spin text-[#087ea5]" />
              <span>{t.submitting}</span>
            </>
          ) : (
            <>
              <span>{t.submitRequest}</span>
              <FiArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
