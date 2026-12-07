"use client";

import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import { TripTypeLocalizedNames } from "@/models/tripType";
import LanguageFlag from "@/components/adminComp/Common/LanguageFlag";
import { useAdminLanguageToggle } from "@/features/i18n/useAdminLanguageToggle";
import LanguageToggleButton from "@/components/adminComp/Common/LanguageToggleButton";
import CollapsibleLanguageSection from "@/components/adminComp/Common/CollapsibleLanguageSection";
import { filterEnabledAdminLanguages } from "@/features/i18n/adminLanguageConfig";

interface TripTypeNamesFieldsProps {
  names: TripTypeLocalizedNames;
  showEditableInputs: boolean;
  onChange: (key: keyof TripTypeLocalizedNames, val: string) => void;
}

export default function TripTypeNamesFields({
  names,
  showEditableInputs,
  onChange,
}: TripTypeNamesFieldsProps) {
  const { showAllLanguages, toggleLanguages } = useAdminLanguageToggle();

  const englishLanguage = TRIP_TYPE_LANGUAGES.filter(
    (lang) => lang.code === "EN"
  );
  const otherLanguages = TRIP_TYPE_LANGUAGES.filter(
    (lang) => lang.code !== "EN"
  );

  if (showEditableInputs) {
    return (
      <div className="space-y-3">
        <div className="space-y-3.5">
          {englishLanguage.map((lang) => (
            <div
              key={lang.code}
              className="space-y-1 p-3 rounded-xl bg-[#f7fcfd]/50 border border-[#102c4c]/10"
            >
              <div className="flex items-center gap-1.5">
                <LanguageFlag code={lang.code} size="sm" />
                <span className="text-[11px] font-bold text-[#102c4c]/80">
                  {lang.label} *
                </span>
              </div>
              <input
                type="text"
                required
                value={names[lang.formKey]}
                onChange={(e) => onChange(lang.formKey, e.target.value)}
                placeholder={`Trip type name in ${lang.label.split(" ")[0]}`}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
              />
            </div>
          ))}
        </div>

        <LanguageToggleButton
          isExpanded={showAllLanguages}
          onToggle={toggleLanguages}
          hiddenLanguageCount={otherLanguages.length}
        />

        <CollapsibleLanguageSection isExpanded={showAllLanguages}>
          <div className="space-y-3.5">
            {otherLanguages.map((lang) => (
              <div key={lang.code} className="space-y-1 p-3 rounded-xl bg-white">
                <div className="flex items-center gap-1.5">
                  <LanguageFlag code={lang.code} size="sm" />
                  <span className="text-[11px] font-bold text-[#102c4c]/80">
                    {lang.label}
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 font-medium ml-auto">
                    Optional
                  </span>
                </div>
                <input
                  type="text"
                  value={names[lang.formKey]}
                  onChange={(e) => onChange(lang.formKey, e.target.value)}
                  placeholder={`Trip type name in ${lang.label.split(" ")[0]}`}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
                />
              </div>
            ))}
          </div>
        </CollapsibleLanguageSection>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#102c4c]/10 bg-[#f7fcfd]/50 divide-y divide-[#102c4c]/5">
      {filterEnabledAdminLanguages(TRIP_TYPE_LANGUAGES).map((lang) => (
        <div
          key={lang.code}
          className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs"
        >
          <span className="flex items-center gap-1.5 font-bold text-[#4c6577]">
            <LanguageFlag code={lang.code} size="xs" />
            <span>{lang.label}</span>
          </span>
          <span className="font-semibold text-[#102c4c] truncate">
            {names[lang.formKey] || names.En || "-"}
          </span>
        </div>
      ))}
    </div>
  );
}

