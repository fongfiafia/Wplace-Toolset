import { Pathnames } from "next-intl/routing";

export const locales = [
  "en",
  "zh",
  "pt",
  "de",
  "es",
  "fr",
  "uk",
  "vi",
  "pl",
  "ja",
  "nl",
  "ru",
  "tr",
];

export const localeNames: any = {
  en: "🇺🇸English",
  zh: "🇨🇳中文",
  pt: "🇵🇹Português",
  de: "🇩🇪Deutsch",
  es: "🇪🇸Español",
  fr: "🇫🇷Français",
  uk: "🇺🇦Українська",
  vi: "🇻🇳Tiếng Việt",
  pl: "🇵🇱Polski",
  ja: "🇯🇵日本語",
  nl: "🇳🇱Nederlands",
  ru: "🇷🇺Русский",
  tr: "🇹🇷Türkçe",
};

export const defaultLocale = "en";

export const localePrefix = "as-needed";

export const localeDetection =
  process.env.NEXT_PUBLIC_LOCALE_DETECTION === "true";

export const pathnames = {
  en: {
    privacy: "/privacy-policy",
    "terms-of-service": "/terms-of-service",
  },
} satisfies Pathnames<typeof locales>;
