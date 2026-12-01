import { SupportedLocale } from "@/features/i18n/i18nConfig";
import { BackendLanguageCode } from "@/models/tripType";

export function localeToBackendLanguage(
  _locale?: SupportedLocale | string | null
): BackendLanguageCode {
  return "EN";
}
