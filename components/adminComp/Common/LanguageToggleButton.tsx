"use client";

import { FiChevronDown, FiChevronUp, FiGlobe } from "react-icons/fi";
import { isEnglishOnlyMode } from "@/features/i18n/adminLanguageConfig";

interface LanguageToggleButtonProps {
  isExpanded: boolean;
  onToggle: () => void;
  hiddenLanguageCount?: number;
  className?: string;
}

export default function LanguageToggleButton({
  isExpanded,
  onToggle,
  hiddenLanguageCount = 4,
  className = "",
}: LanguageToggleButtonProps) {
  if (isEnglishOnlyMode()) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 bg-white hover:bg-gray-50 hover:border-[#102c4c]/30 transition-all duration-200 group ${className}`}
    >
      <FiGlobe className="w-4 h-4 text-[#4c6577] group-hover:text-[#102c4c] transition-colors" />
      <span className="text-sm font-semibold text-[#102c4c]">
        {isExpanded
          ? "Hide optional languages"
          : `Show ${hiddenLanguageCount} other languages`}
      </span>
      <span className="text-xs text-[#4c6577] font-medium">
        {isExpanded ? "" : "(FR, RU, RO, IT)"}
      </span>
      {isExpanded ? (
        <FiChevronUp className="w-4 h-4 text-[#4c6577] group-hover:text-[#102c4c] transition-colors" />
      ) : (
        <FiChevronDown className="w-4 h-4 text-[#4c6577] group-hover:text-[#102c4c] transition-colors" />
      )}
    </button>
  );
}
