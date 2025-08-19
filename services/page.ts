import { LandingPage } from "@/types/pages/landing";
import { ToolsPage } from "@/types/pages/tools";
import { GeocodePage } from "@/types/pages/geocode";
import { ColorsPalettePage } from "@/types/pages/colors-palette";
import { BlueMarblePage } from "@/types/pages/blue-marble";
import { DownDetectorPage } from "@/types/pages/down-detector";
import { WplaceLeaderboardPage } from "@/types/pages/wplace-leaderboard";
import {DrawingPixelPage  } from "@/types/pages/drawing-pixel";

export async function getLandingPage(locale: string): Promise<LandingPage> {
  try {
    if (locale === "zh-CN") {
      locale = "zh";
    }
    return await import(
      `@/i18n/pages/landing/${locale.toLowerCase()}.json`
    ).then((module) => module.default);
  } catch (error) {
    console.warn(`Failed to load ${locale}.json, falling back to en.json`);
    return await import("@/i18n/pages/landing/en.json").then(
      (module) => module.default as LandingPage
    );
  }
}

export async function getToolsPage(locale: string): Promise<ToolsPage> {
  try {
    if (locale === "zh-CN") {
      locale = "zh";
    }
    return await import(`@/i18n/pages/tools/${locale.toLowerCase()}.json`).then(
      (module) => module.default
    );
  } catch (error) {
    console.warn(
      `Failed to load tools ${locale}.json, falling back to en.json`
    );
    return await import("@/i18n/pages/tools/en.json").then(
      (module) => module.default as ToolsPage
    );
  }
}

export async function getGeocodePage(locale: string): Promise<GeocodePage> {
  try {
    if (locale === "zh-CN") {
      locale = "zh";
    }
    return await import(
      `@/i18n/pages/geocode/${locale.toLowerCase()}.json`
    ).then((m) => m.default);
  } catch (error) {
    console.warn(
      `Failed to load geocode ${locale}.json, falling back to en.json`
    );
    return await import("@/i18n/pages/geocode/en.json").then(
      (m) => m.default as GeocodePage
    );
  }
}

export async function getColorsPalettePage(
  locale: string
): Promise<ColorsPalettePage> {
  try {
    if (locale === "zh-CN") locale = "zh";
    return await import(
      `@/i18n/pages/colors-palette/${locale.toLowerCase()}.json`
    ).then((m) => m.default);
  } catch (e) {
    console.warn(
      `Failed to load colors-palette ${locale}.json, falling back to en.json`
    );
    return await import("@/i18n/pages/colors-palette/en.json").then(
      (m) => m.default as ColorsPalettePage
    );
  }
}

export async function getBlueMarblePage(
  locale: string
): Promise<BlueMarblePage> {
  try {
    if (locale === "zh-CN") locale = "zh";
    return await import(
      `@/i18n/pages/blue-marble/${locale.toLowerCase()}.json`
    ).then((m) => m.default);
  } catch (e) {
    console.warn(
      `Failed to load blue-marble ${locale}.json, falling back to en.json`
    );
    return await import("@/i18n/pages/blue-marble/en.json").then(
      (m) => m.default as BlueMarblePage
    );
  }
}

export async function getDownDetectorPage(
  locale: string
): Promise<DownDetectorPage> {
  try {
    if (locale === "zh-CN") locale = "zh";
    return await import(
      `@/i18n/pages/down-detector/${locale.toLowerCase()}.json`
    ).then((m) => m.default);
  } catch (e) {
    console.warn(
      `Failed to load down-detector ${locale}.json, falling back to en.json`
    );
    return await import("@/i18n/pages/down-detector/en.json").then(
      (m) => m.default as DownDetectorPage
    );
  }
}

export async function getWplaceLeaderboardPage(
  locale: string
): Promise<WplaceLeaderboardPage> {
  try {
    if (locale === "zh-CN") locale = "zh";
    return await import(
      `@/i18n/pages/wplace-leaderboard/${locale.toLowerCase()}.json`
    ).then((m) => m.default);
  } catch (e) {
    console.warn(
      `Failed to load wplace-leaderboard ${locale}.json, falling back to en.json`
    );
    return await import("@/i18n/pages/wplace-leaderboard/en.json").then(
      (m) => m.default as WplaceLeaderboardPage
    );
  }
}


export async function getWplaceDrawingPixelPage(
  locale: string
): Promise<DrawingPixelPage> {
  try {
    if (locale === "zh-CN") locale = "zh";
    return await import(
      `@/i18n/pages/drawing-pixel/${locale.toLowerCase()}.json`
    ).then((m) => m.default);
  } catch (e) {
    console.warn(
      `Failed to load wplace-leaderboard ${locale}.json, falling back to en.json`
    );
    return await import("@/i18n/pages/drawing-pixel/en.json").then(
      (m) => m.default as DrawingPixelPage
    );
  }
}
