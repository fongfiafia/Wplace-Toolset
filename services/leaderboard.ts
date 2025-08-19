const API_BASE_URL = "/api/leaderboard";

export interface RegionLeaderboardEntry {
  id: number;
  name: string;
  cityId: number;
  number: number;
  countryId: number;
  pixelsPainted: number;
  lastLatitude: number;
  lastLongitude: number;
}

export type LeaderboardPeriod = "today" | "week" | "month" | "all";
export type LeaderboardType = "region" | "country" | "player" | "alliance";

const idToCountryWithFlagMap: Map<number, string> = new Map([
  [140, "🇲🇽 Mexico"],
  [235, "🇺🇸 United States"],
  [48, "🇨🇴 Colombia"],
  [31, "🇧🇷 Brazil"],
  [10, "🇦🇷 Argentina"],
  [44, "🇨🇱 Chile"],
  [242, "🇻🇳 Viet Nam"],
  [181, "🇷🇺 Russia"],
  [209, "🇪🇸 Spain"],
  [172, "🇵🇪 Peru"],
  [110, "🇯🇵 Japan"],
  [40, "🇨🇦 Canada"],
  [241, "🇻🇪 Venezuela"],
  [75, "🇫🇷 France"],
  [102, "🇮🇩 Indonesia"],
  [234, "🇬🇧 United Kingdom"],
  [63, "🇪🇨 Ecuador"],
  [194, "🇸🇦 Saudi Arabia"],
  [13, "🇦🇺 Australia"],
  [173, "🇵🇭 Philippines"],
  [90, "🇬🇹 Guatemala"],
  [82, "🇩🇪 Germany"],
  [26, "🇧🇴 Bolivia"],
  [232, "🇺🇦 Ukraine"],
  [52, "🇨🇷 Costa Rica"],
  [175, "🇵🇱 Poland"],
  [104, "🇮🇶 Iraq"],
  [62, "🇩🇴 Dominican Republic"],
  [207, "🇰🇷 South Korea"],
  [97, "🇭🇳 Honduras"],
  [230, "🇹🇷 Türkiye"],
  [65, "🇸🇻 El Salvador"],
  [156, "🇳🇮 Nicaragua"],
  [237, "🇺🇾 Uruguay"],
  [45, "🇨🇳 China"],
  [108, "🇮🇹 Italy"],
  [3, "🇩🇿 Algeria"],
  [155, "🇳🇿 New Zealand"],
  [176, "🇵🇹 Portugal"],
  [171, "🇵🇾 Paraguay"],
  [169, "🇵🇦 Panama"],
  [147, "🇲🇦 Morocco"],
  [5, "🇦🇩 Andorra"],
  [16, "🇧🇸 Bahamas"],
  [220, "🇹🇭 Thailand"],
  [71, "🇫🇰 Falkland Islands (Malvinas)"],
  [131, "🇲🇾 Malaysia"],
  [215, "🇨🇭 Switzerland"],
  [113, "🇰🇿 Kazakhstan"],
  [164, "🇳🇴 Norway"]
]);

export function getCountryFlag(countryId: number): string {
  return idToCountryWithFlagMap.get(countryId) || "";
}

export async function fetchRegionLeaderboard(
  period: LeaderboardPeriod,
  page: number = 0
): Promise<RegionLeaderboardEntry[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/region/${period}/${page}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      cache: "default",
      next: { revalidate: 300 }, // Cache for 5 minutes
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch region leaderboard for ${period}:`, error);
    return [];
  }
}

export async function fetchCountryLeaderboard(
  period: LeaderboardPeriod,
  page: number = 0
): Promise<any[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/country/${period}/${page}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      cache: "default",
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch country leaderboard for ${period}:`, error);
    return [];
  }
}

export async function fetchPlayerLeaderboard(
  period: LeaderboardPeriod,
  page: number = 0
): Promise<any[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/player/${period}/${page}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      cache: "default",
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch player leaderboard for ${period}:`, error);
    return [];
  }
}

export async function fetchAllianceLeaderboard(
  period: LeaderboardPeriod,
  page: number = 0
): Promise<any[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/alliance/${period}/${page}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      cache: "default",
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch alliance leaderboard for ${period}:`, error);
    return [];
  }
}
