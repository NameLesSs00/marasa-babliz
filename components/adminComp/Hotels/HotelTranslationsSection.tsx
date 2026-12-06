"use client";

import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import { HotelTranslationInput } from "@/models/hotel";
import LanguageFlag from "@/components/adminComp/Common/LanguageFlag";
import { useAdminLanguageToggle } from "@/features/i18n/useAdminLanguageToggle";
import LanguageToggleButton from "@/components/adminComp/Common/LanguageToggleButton";
import CollapsibleLanguageSection from "@/components/adminComp/Common/CollapsibleLanguageSection";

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
  const { showAllLanguages, toggleLanguages } = useAdminLanguageToggle();

  const englishLanguage = TRIP_TYPE_LANGUAGES.filter(
    (lang) => lang.code === "EN"
  );
  const otherLanguages = TRIP_TYPE_LANGUAGES.filter(
    (lang) => lang.code !== "EN"
  );

  const renderLanguageFields = (lang: typeof TRIP_TYPE_LANGUAGES[0]) => {
    const key = lang.code.toLowerCase() as keyof HotelTranslationInput;
    const isEn = lang.code === "EN";

    return (
      <div
        key={lang.code}
        className={`p-4 rounded-2xl border space-y-3 ${
          isEn
            ? "border-[#102c4c]/20 bg-[#f7fcfd]/50 ring-1 ring-[#102c4c]/10"
            : "border-gray-200 bg-white"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#102c4c] uppercase tracking-wider flex items-center gap-2">
            <LanguageFlag code={lang.code} size="sm" />
            <span className="px-2 py-0.5 rounded-md bg-[#102c4c]/10 text-[#102c4c] font-mono text-[11px]">
              {lang.code}
            </span>
            <span>{lang.label}</span>
            {isEn && <span>*</span>}
          </span>
          {!isEn && (
            <span className="text-[10px] px-2 py-1 rounded-md bg-blue-50 text-blue-600 font-medium">
              Optional - Auto-falls back to EN
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-600">
            <LanguageFlag code={lang.code} size="xs" />
            <span>
              Hotel Name ({lang.code}) {isEn ? "*" : ""}
            </span>
          </label>
          <input
            type="text"
            required={isEn}
            value={name[key] || ""}
            onChange={(e) => onNameChange(key, e.target.value)}
            placeholder={`Hotel name in ${lang.label.split(" ")[0]}...`}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-600">
            <LanguageFlag code={lang.code} size="xs" />
            <span>
              Location ({lang.code}) {isEn ? "*" : ""}
            </span>
          </label>
          <input
            type="text"
            required={isEn}
            value={location[key] || ""}
            onChange={(e) => onLocationChange(key, e.target.value)}
            placeholder={`Location in ${lang.label.split(" ")[0]} (e.g. Hurghada, Red Sea, Egypt)...`}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-600">
            <LanguageFlag code={lang.code} size="xs" />
            <span>Description ({lang.code})</span>
          </label>
          <textarea
            rows={2}
            value={description[key] || ""}
            onChange={(e) => onDescriptionChange(key, e.target.value)}
            placeholder={`Resort description in ${lang.label.split(" ")[0]}...`}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 pt-4 border-t border-gray-100">
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-[#102c4c] block">
          Hotel Name, Location & Description
        </label>
        <p className="text-[11px] text-[#4c6577] mt-0.5">
          English is required. Other languages are optional and will fallback
          to English if left blank.
        </p>
      </div>

      <div className="space-y-4">
        {englishLanguage.map(renderLanguageFields)}

        <LanguageToggleButton
          isExpanded={showAllLanguages}
          onToggle={toggleLanguages}
          hiddenLanguageCount={otherLanguages.length}
        />

        <CollapsibleLanguageSection isExpanded={showAllLanguages}>
          {otherLanguages.map(renderLanguageFields)}
        </CollapsibleLanguageSection>
      </div>
    </div>
  );
}
          const key = lang.code.toLowerCase() as keyof HotelTranslationInput;
          const isEn = lang.code === "EN";

          return (
            <div
              key={lang.code}
              className={`p-4 rounded-2xl border space-y-3 ${
                isEn
                  ? "border-[#102c4c]/20 bg-[#f7fcfd]/50 ring-1 ring-[#102c4c]/10"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#102c4c] uppercase tracking-wider flex items-center gap-2">
                  <LanguageFlag code={lang.code} size="sm" />
                  <span className="px-2 py-0.5 rounded-md bg-[#102c4c]/10 text-[#102c4c] font-mono text-[11px]">
                    {lang.code}
                  </span>
                  <span>{lang.label}</span>
                  {isEn && <span>*</span>}
                </span>
                {!isEn && (
                  <span className="text-[10px] text-gray-400 font-medium">
                    Auto-falls back to EN
                  </span>
                )}
              </div>

              {/* Hotel Name */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-600">
                  <LanguageFlag code={lang.code} size="xs" />
                  <span>
                    Hotel Name ({lang.code}) {isEn ? "*" : ""}
                  </span>
                </label>
                <input
                  type="text"
                  required={isEn}
                  value={name[key] || ""}
                  onChange={(e) => onNameChange(key, e.target.value)}
                  placeholder={`Hotel name in ${lang.label.split(" ")[0]}...`}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
                />
              </div>

              {/* Location */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-600">
                  <LanguageFlag code={lang.code} size="xs" />
                  <span>
                    Location ({lang.code}) {isEn ? "*" : ""}
                  </span>
                </label>
                <input
                  type="text"
                  required={isEn}
                  value={location[key] || ""}
                  onChange={(e) => onLocationChange(key, e.target.value)}
                  placeholder={`Location in ${lang.label.split(" ")[0]} (e.g. Hurghada, Red Sea, Egypt)...`}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-600">
                  <LanguageFlag code={lang.code} size="xs" />
                  <span>Description ({lang.code})</span>
                </label>
                <textarea
                  rows={2}
                  value={description[key] || ""}
                  onChange={(e) => onDescriptionChange(key, e.target.value)}
                  placeholder={`Resort description in ${lang.label.split(" ")[0]}...`}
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
