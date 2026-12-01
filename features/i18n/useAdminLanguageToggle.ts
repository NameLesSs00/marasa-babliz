import { useState } from "react";

export function useAdminLanguageToggle(initialExpanded = false) {
  const [showAllLanguages, setShowAllLanguages] = useState(initialExpanded);

  return {
    showAllLanguages,
    setShowAllLanguages,
    toggleLanguages: () => setShowAllLanguages(!showAllLanguages),
    isEnglishOnly: !showAllLanguages,
    expandLanguages: () => setShowAllLanguages(true),
    collapseLanguages: () => setShowAllLanguages(false),
  };
}
