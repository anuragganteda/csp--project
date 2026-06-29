import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { localeDisplayNames, supportedLocales, translations, type Locale } from "@/locales";

const DEFAULT_LOCALE: Locale = "en";
const LOCALE_STORAGE_KEY = "kalakart_locale";

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  localeDisplayNames: Record<Locale, string>;
  supportedLocales: Locale[];
}>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: (key) => key,
  localeDisplayNames,
  supportedLocales,
});

function getBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith("hi")) return "hi";
  if (lang.startsWith("te")) return "te";
  return "en";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const saved =
      typeof localStorage !== "undefined" ? localStorage.getItem(LOCALE_STORAGE_KEY) : null;
    if (saved && supportedLocales.includes(saved as Locale)) {
      setLocaleState(saved as Locale);
      return;
    }
    setLocaleState(getBrowserLocale());
  }, []);

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale);
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    }
  };

  const t = useMemo(() => {
    return (key: string, params?: Record<string, string | number>) => {
      let translation = translations[locale]?.[key] ?? key;
      if (!params) return translation;
      return Object.entries(params).reduce((result, [paramKey, paramValue]) => {
        return result.replaceAll(`{${paramKey}}`, String(paramValue));
      }, translation);
    };
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t, localeDisplayNames, supportedLocales }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
