export type AdminLanguageMode = "english-only" | "multilingual";

export interface AdminLanguageConfig {
  mode: AdminLanguageMode;
  defaultLanguage: "EN";
  availableLanguages: Array<{
    code: "EN" | "FR" | "RU" | "RO" | "IT";
    label: string;
    nativeLabel: string;
    enabled: boolean;
    isRequired: boolean;
  }>;
}

export const ADMIN_LANGUAGE_CONFIG: AdminLanguageConfig = {
  mode: "english-only",
  defaultLanguage: "EN",
  availableLanguages: [
    {
      code: "EN",
      label: "English",
      nativeLabel: "English",
      enabled: true,
      isRequired: true,
    },
    {
      code: "FR",
      label: "French",
      nativeLabel: "Français",
      enabled: false,
      isRequired: false,
    },
    {
      code: "RU",
      label: "Russian",
      nativeLabel: "Русский",
      enabled: false,
      isRequired: false,
    },
    {
      code: "RO",
      label: "Romanian",
      nativeLabel: "Română",
      enabled: false,
      isRequired: false,
    },
    {
      code: "IT",
      label: "Italian",
      nativeLabel: "Italiano",
      enabled: false,
      isRequired: false,
    },
  ],
};

export function getEnabledAdminLanguages() {
  return ADMIN_LANGUAGE_CONFIG.availableLanguages.filter((lang) => lang.enabled);
}

export function getOptionalAdminLanguages() {
  return ADMIN_LANGUAGE_CONFIG.availableLanguages.filter(
    (lang) => !lang.enabled && !lang.isRequired
  );
}

export function isEnglishOnlyMode(): boolean {
  return ADMIN_LANGUAGE_CONFIG.mode === "english-only";
}

export function getAdminLanguageMode(): AdminLanguageMode {
  return ADMIN_LANGUAGE_CONFIG.mode;
}
