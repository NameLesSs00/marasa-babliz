"use client";

import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import { HotelTranslationInput } from "@/models/hotel";
import LanguageFlag from "@/components/adminComp/Common/LanguageFlag";
import { filterEnabledAdminLanguages } from "@/features/i18n/adminLanguageConfig";

interface HotelTranslationsSectionProps {
  name: HotelTranslationInput;
  onNameChange: (langKey: keyof HotelTranslationInput, value: string) => void;
  location: HotelTranslationInput;
  onLocationChange: (
    langKey: keyof HotelTranslationInput,
    value: string
  ) => void;
  description: HotelTranslationInput;
  onDescriptionChange: (
    langKey: keyof HotelTranslationInput,
    value: string
  ) => void;
}

export default function HotelTranslationsSection({
  name,
  onNameChange,
  location,
  onLocationChange,
  description,
  onDescriptionChange,
}: HotelTranslationsSectionProps) {
  return (
    <div className="space-y-4 pt-4 border-t border-gray-100">
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-[#102c4c] block">
          Hotel Name, Location &amp; Description
        </label>
        <p className="text-[11px] text-[#4c6577] mt-0.5">
          Enter hotel details in English.
        </p>
      </div>

      <div className="space-y-4">
        {filterEnabledAdminLanguages(TRIP_TYPE_LANGUAGES).map((lang) => {
          const key = lang.code.toLowerCase() as keyof HotelTranslationInput;

          return (
            <div
              key={lang.code}
              className="p-4 rounded-2xl border border-[#102c4c]/20 bg-[#f7fcfd]/50 ring-1 ring-[#102c4c]/10 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#102c4c] uppercase tracking-wider">
                <LanguageFlag code={lang.code} size="sm" />
                <span>{lang.label} *</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-600">
                  Hotel Name
                </label>
                <input
                  type="text"
                  required
                  value={name[key] || ""}
                  onChange={(event) => onNameChange(key, event.target.value)}
                  placeholder="Hotel name in English..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-600">
                  Location
                </label>
                <input
                  type="text"
                  required
                  value={location[key] || ""}
                  onChange={(event) =>
                    onLocationChange(key, event.target.value)
                  }
                  placeholder="Location (e.g. Hurghada, Red Sea, Egypt)..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-600">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description[key] || ""}
                  onChange={(event) =>
                    onDescriptionChange(key, event.target.value)
                  }
                  placeholder="Resort description in English..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
