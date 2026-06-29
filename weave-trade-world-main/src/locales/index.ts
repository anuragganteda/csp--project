import en from "./en";
import hi from "./hi";
import te from "./te";

export type Locale = "en" | "hi" | "te";

export const supportedLocales: Locale[] = ["en", "hi", "te"];

export const localeDisplayNames: Record<Locale, string> = {
  en: "English",
  hi: "हिन्दी",
  te: "తెలుగు",
};

export const translations: Record<Locale, Record<string, string>> = {
  en,
  hi,
  te,
};
