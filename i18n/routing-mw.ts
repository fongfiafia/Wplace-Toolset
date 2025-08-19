import { defineRouting } from "next-intl/routing";
import {
  defaultLocale,
  localeDetection,
  localePrefix,
  locales,
  pathnames,
} from "./locale";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix,
  pathnames,
  localeDetection,
});
