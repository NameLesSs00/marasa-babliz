import { useState } from "react";
import { isEnglishOnlyMode } from "./adminLanguageConfig";

export function useAdminLanguageToggle(initialExpanded = false) {
  const isEnglishOnly = isEnglishOnlyMode();
  const [showAllLanguages, setShowAllLanguages] = useState(
    initialExpanded && !isEnglishOnly
  );

  return {
    showAllLanguages: !isEnglishOnly && showAllLanguages,
    setShowAllLanguages: (expanded: boolean) => {
      if (!isEnglishOnly) setShowAllLanguages(expanded);
    },
    toggleLanguages: () => {
      if (!isEnglishOnly) setShowAllLanguages((expanded) => !expanded);
    },
    isEnglishOnly,
    expandLanguages: () => {
      if (!isEnglishOnly) setShowAllLanguages(true);
    },
    collapseLanguages: () => setShowAllLanguages(false),
  };
}
