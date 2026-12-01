"use client";

import { createContext, useContext, useEffect, ReactNode } from "react";
import {
  Dictionary,
  getDictionary,
  getLocaleDirection,
  SupportedLocale,
  DEFAULT_LOCALE,
} from "@/features/i18n/i18nConfig";

interface LocaleContextValue {
  locale: SupportedLocale;
  direction: "ltr" | "rtl";
  dictionary: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  direction: "ltr",
  dictionary: getDictionary(DEFAULT_LOCALE),
});

interface LocaleProviderProps {
  children: ReactNode;
}

export default function LocaleProvider({
  children,
}: LocaleProviderProps) {
  const locale = DEFAULT_LOCALE;
  const direction = getLocaleDirection(locale);
  const dictionary = getDictionary(locale);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = locale;
      document.documentElement.dir = direction;
    }

  }, [direction, locale]);

  return (
    <LocaleContext.Provider value={{ locale, direction, dictionary }}>
      <div dir={direction} className="min-h-screen">
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}
