"use client";

import { useState, useEffect } from "react";
import { WplaceLeaderboardPage } from "@/types/pages/wplace-leaderboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Icon from "@/components/icon";

import {
  fetchRegionLeaderboard,
  fetchCountryLeaderboard,
  fetchPlayerLeaderboard,
  fetchAllianceLeaderboard,
  getCountryFlag,
  LeaderboardPeriod,
} from "@/services/leaderboard";
import {
  RegionToday,
  RegionWeek,
  RegionMonthly,
  RegionAll,
} from "./region-data";
import { getMockData, GenericLeaderboardEntry } from "./mock-data";
import WplaceLeaderboardSEOSection from "./seo-section";

interface RegionLeaderboardEntry {
  id: number;
  name: string;
  cityId: number;
  number: number;
  countryId: number;
  pixelsPainted: number;
  lastLatitude: number;
  lastLongitude: number;
}

interface WplaceLeaderboardProps {
  page: WplaceLeaderboardPage;
}

// Helper function to generate Wplace visit URL for Wplace leaderboard rank locations
function getWplaceVisitUrl(
  latitude: number,
  longitude: number,
  zoom: number = 12
): string {
  return `https://wplace.live/?lat=${latitude}&lng=${longitude}&zoom=${zoom}`;
}

function RegionLeaderboardColumn({
  title,
  period,
  loading,
  noDataText,
}: {
  title: string;
  period: LeaderboardPeriod;
  loading: boolean;
  noDataText: string;
}) {
  const [data, setData] = useState<RegionLeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Initialize with static data on component mount
  useEffect(() => {
    if (period === "today") {
      setData(RegionToday);
    } else if (period == "week") {
      setData(RegionWeek);
    } else if (period == "month") {
      setData(RegionMonthly);
    } else if (period == "all") {
      setData(RegionAll);
    }
  }, [period]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const result = await fetchRegionLeaderboard(period);
      setData(result);
    } catch (error) {
      console.error(`Failed to load region data for ${period}:`, error);
      // Keep existing data on error
    } finally {
      setIsRefreshing(false);
    }
  };

  if (isLoading || loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <Button
            size="sm"
            variant="default"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </Button>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="text-muted-foreground text-sm">
            Loading Wplace leaderboard rank...
          </div>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <Button
            size="sm"
            variant="default"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </Button>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="text-muted-foreground text-sm">{noDataText}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-9 pb-10">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <Button
          size="sm"
          variant="default"
          onClick={handleRefresh}
          disabled={isRefreshing}
          title="Refresh Wplace leaderboard rank data"
        >
          {isRefreshing ? "Refreshing..." : "Refresh"}
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between text-sm text-muted-foreground font-medium border-b pb-2">
        <span>Wplace Region Rank</span>
        <span>Pixels painted</span>
      </div>

      {/* Data rows */}
      <div className="space-y-2">
        {data.slice(0, 10).map((entry) => (
          <div
            key={entry.id}
            className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary font-semibold text-xs">
                {entry.number}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">
                  {getCountryFlag(entry.countryId)}
                </span>
                <span className="font-medium text-sm">
                  {entry.name} #{entry.number}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="font-semibold text-sm">
                  {entry.pixelsPainted.toLocaleString()}
                </div>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  window.open(
                    getWplaceVisitUrl(entry.lastLatitude, entry.lastLongitude),
                    "_blank"
                  )
                }
                title="Visit Wplace leaderboard rank location"
              >
                <Icon name="RiExternalLinkLine" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GenericLeaderboardColumn({
  title,
  period,
  type,
  loading,
  noDataText,
}: {
  title: string;
  period: LeaderboardPeriod;
  type: "country" | "player" | "alliance";
  loading: boolean;
  noDataText: string;
}) {
  const [data, setData] = useState<GenericLeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Initialize with mock data on component mount
  useEffect(() => {
  
    const mockData = getMockData(type, period);
    setData(mockData);
  }, [period, type]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      let result: any[] = [];
      switch (type) {
        case "country":
          result = await fetchCountryLeaderboard(period);
          break;
        case "player":
          result = await fetchPlayerLeaderboard(period);
          break;
        case "alliance":
          result = await fetchAllianceLeaderboard(period);
          break;
      }
      setData(result);
    } catch (error) {
      console.error(`Failed to load ${type} data for ${period}:`, error);
      // Keep existing data on error
    } finally {
      setIsRefreshing(false);
    }
  };

  if (isLoading || loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <Button
            size="sm"
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </Button>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="text-muted-foreground text-sm">
            Loading Wplace leaderboard rank...
          </div>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <Button
            size="sm"
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </Button>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="text-muted-foreground text-sm">{noDataText}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <Button
          size="sm"
          variant="outline"
          onClick={handleRefresh}
          disabled={isRefreshing}
          title="Refresh Wplace leaderboard rank data"
        >
          {isRefreshing ? "Refreshing..." : "Refresh"}
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between text-sm text-muted-foreground font-medium border-b pb-2">
        <span>Wplace {type.charAt(0).toUpperCase() + type.slice(1)} Rank</span>
        <span>Pixels painted</span>
      </div>

      <div className="space-y-2">
        {data.slice(0, 10).map((entry, index) => (
          <div
            key={entry.id || index}
            className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary font-semibold text-xs">
                {index + 1}
              </div>
              <div className="flex items-center gap-2">
                {entry.id && (
                  <span className="text-lg">
                    {getCountryFlag(entry.id)}
                  </span>
                )}
                <span className="font-medium text-sm truncate">
                  {entry.name}
                </span>
                <span className="font-medium text-sm truncate">
                  {getCountryFlag(entry.equippedFlag || 0)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm">
                {(entry.pixelsPainted || entry.score || 0).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RegionLeaderboardSection({
  title,
  periods,
}: {
  title: string;
  periods: any;
}) {
  const [loading] = useState(false);

  return (
    <section className="space-y-8">
      <h2 className="text-2xl font-bold">{title}</h2>

      {/* Two by two grid layout for all time periods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RegionLeaderboardColumn
          title={periods.today}
          period="today"
          loading={loading}
          noDataText="Wplace"
        />

        <RegionLeaderboardColumn
          title={periods.week}
          period="week"
          loading={loading}
          noDataText="Wplace leaderboard rank unavailable - visit Wplace later"
        />

        <RegionLeaderboardColumn
          title={periods.month}
          period="month"
          loading={loading}
          noDataText="Wplace leaderboard rank unavailable - visit Wplace later"
        />

        <RegionLeaderboardColumn
          title={periods.all_time}
          period="all"
          loading={loading}
          noDataText="Wplace leaderboard rank unavailable - visit Wplace later"
        />
      </div>
    </section>
  );
}

function GenericLeaderboardSection({
  title,
  periods,
  type,
}: {
  title: string;
  periods: any;
  type: "country" | "player" | "alliance";
}) {
  const [loading] = useState(false);

  return (
    <section className="space-y-8">
      <h2 className="text-2xl font-bold">{title}</h2>

      {/* Two by two grid layout for all time periods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GenericLeaderboardColumn
          title={periods.today}
          period="today"
          type={type}
          loading={loading}
          noDataText="Wplace leaderboard rank unavailable - visit Wplace later"
        />

        <GenericLeaderboardColumn
          title={periods.week}
          period="week"
          type={type}
          loading={loading}
          noDataText="Wplace leaderboard rank unavailable - visit Wplace later"
        />

        <GenericLeaderboardColumn
          title={periods.month}
          period="month"
          type={type}
          loading={loading}
          noDataText="Wplace leaderboard rank unavailable - visit Wplace later"
        />

        <GenericLeaderboardColumn
          title={periods.all_time}
          period="all"
          type={type}
          loading={loading}
          noDataText="Wplace leaderboard rank unavailable - visit Wplace later"
        />
      </div>
    </section>
  );
}

export default function WplaceLeaderboard({ page }: WplaceLeaderboardProps) {
  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="py-14">
        <div className="container text-center">
          <Badge
            variant="outline"
            className="mb-6 text-primary border-primary/20"
          >
            Leaderboard
          </Badge>
          <h1 className="mb-4 text-4xl font-bold lg:text-6xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {page.title}
          </h1>
          <p className="mx-auto max-w-3xl text-muted-foreground lg:text-lg">
            {page.description}
          </p>
        </div>
      </section>

      {/* Leaderboard Sections */}
      <div className="container space-y-20 pb-16">
        {/* Regions Leaderboard start*/}
        <RegionLeaderboardSection
          title={page.sections.regions.title}
          periods={page.sections.regions.periods}
        />

        {/* Countries Leaderboard */}
        <GenericLeaderboardSection
          title={page.sections.countries.title}
          periods={page.sections.countries.periods}
          type="country"
        />

        {/* Players Leaderboard */}
        <GenericLeaderboardSection
          title={page.sections.players.title}
          periods={page.sections.players.periods}
          type="player"
        />

        {/* Alliances Leaderboard */}
        <GenericLeaderboardSection
          title={page.sections.alliances.title}
          periods={page.sections.alliances.periods}
          type="alliance"
        />
      </div>

      <WplaceLeaderboardSEOSection seoData={page.seo_section}/>
    </div>
  );
}
