"use client";

import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import { DestinationLocalizedNames } from "@/models/destination";
import LanguageFlag from "@/components/adminComp/Common/LanguageFlag";
import { useAdminLanguageToggle } from "@/features/i18n/useAdminLanguageToggle";
import LanguageToggleButton from "@/components/adminComp/Common/LanguageToggleButton";
import CollapsibleLanguageSection from "@/components/adminComp/Common/CollapsibleLanguageSection";

interface DestinationNamesFieldsProps {
  names: DestinationLocalizedNames;
  onChange: (key: keyof DestinationLocalizedNames, value: string) => void;
}

export default function DestinationNamesFields({
  names,
  onChange,
}: DestinationNamesFieldsProps) {
  const { showAllLanguages, toggleLanguages } = useAdminLanguageToggle();

  const englishLanguage = TRIP_TYPE_LANGUAGES.filter(
    (lang) => lang.code === "EN"
  );
  const otherLanguages = TRIP_TYPE_LANGUAGES.filter(
    (lang) => lang.code !== "EN"
  );

  const renderLanguageField = (lang: typeof TRIP_TYPE_LANGUAGES[0]) => {
    const isEn = lang.code === "EN";
    return (
      <div
        key={lang.code}
        className={`space-y-1 p-3 rounded-xl ${
          isEn ? "bg-[#f7fcfd]/50 border border-[#102c4c]/10" : "bg-white"
        }`}
      >
        <div className="flex items-center gap-1.5">
          <LanguageFlag code={lang.code} size="sm" />
          <span className="text-[11px] font-bold text-[#102c4c]/80">
            {lang.label} {isEn ? "*" : ""}
          </span>
          {!isEn && (
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 font-medium ml-auto">
              Optional
            </span>
          )}
        </div>
        <input
          type="text"
          required={isEn}
          value={names[lang.formKey]}
          onChange={(e) => onChange(lang.formKey, e.target.value)}
          placeholder={`City or region name in ${lang.label.split(" ")[0]}`}
          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
        />
      </div>
    );
  };

  return (
    <div className="space-y-3 pt-3 border-t border-gray-100">
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-[#102c4c] block">
          Destination Name
        </label>
        <p className="text-[11px] text-[#4c6577] mt-0.5">
          English is required. Other languages are optional.
        </p>
      </div>
      <div className="space-y-3">
        {englishLanguage.map(renderLanguageField)}

        <LanguageToggleButton
          isExpanded={showAllLanguages}
          onToggle={toggleLanguages}
          hiddenLanguageCount={otherLanguages.length}
        />

        <CollapsibleLanguageSection isExpanded={showAllLanguages}>
          <div className="space-y-3">
            {otherLanguages.map(renderLanguageField)}
          </div>
        </CollapsibleLanguageSection>
      </div>
    </div>
  );
}
