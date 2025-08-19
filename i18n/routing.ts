import {
  defaultLocale,
  localeDetection,
  localePrefix,
  locales,
  pathnames,
} from "./locale";

import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix,
  pathnames,
  localeDetection,
});

// Export navigation helpers for app/pages usage only (not used by middleware directly)
export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
