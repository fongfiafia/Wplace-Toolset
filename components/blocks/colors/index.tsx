"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Icon from "@/components/icon";
import { Section as SectionType } from "@/types/blocks/section";
import { useState } from "react";
import { toast } from "sonner";

export default function Colors({ section }: { section: SectionType }) {
  if (section.disabled) {
    return null;
  }

  // Access internationalized content
  const sectionData = section as any;
  const colorData = sectionData.colors || {};

  // Separate colors by type - handle different language labels
  const freeColors =
    section.items?.filter((item) => {
      const label = item.label?.toLowerCase();
      return (
        label === "free" ||
        label === "kostenlos" ||
        label === "grátis" ||
        label === "miễn phí" ||
        label === "gratuit" ||
        label === "gratis" ||
        label === "gratuito" ||
        label === "darmowy" ||
        label === "darmowe" ||
        label === "無料" ||
        label === "бесплатно" ||
        label === "ücretsiz" ||
        label === "безкоштовно" ||
        label === "免费"
      );
    }) || [];
  const paidColors =
    section.items?.filter((item) => {
      const label = item.label?.toLowerCase();
      return (
        label === "paid" ||
        label === "kostenpflichtig" ||
        label === "pago" ||
        label === "có phí" ||
        label === "payant" ||
        label === "betaald" ||
        label === "pagado" ||
        label === "de pago" ||
        label === "płatny" ||
        label === "płatne" ||
        label === "有料" ||
        label === "платно" ||
        label === "ücretli" ||
        label === "платний" ||
        label === "高级"
      );
    }) || [];

  const [activeTab, setActiveTab] = useState("free");
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const handleCopyColor = async (hex: string, colorName: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedColor(hex);
      toast.success(`Copied ${colorName}: ${hex}`);
      setTimeout(() => setCopiedColor(null), 2000);
    } catch (err) {
      toast.error("Failed to copy color code");
    }
  };

  const activeColors = activeTab === "free" ? freeColors : paidColors;

  return (
    <section id={section.name} className="py-24">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          {section.label && (
            <Badge
              variant="outline"
              className="mb-6 text-primary border-primary/20"
            >
              {section.label}
            </Badge>
          )}
          <h1 className="mb-6 text-4xl font-bold lg:text-5xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {section.title}
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {section.description}
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mx-auto max-w-md mb-12">
          <div className="flex rounded-xl border border-border bg-muted/50 p-1">
            <button
              onClick={() => setActiveTab("free")}
              className={`flex-1 rounded-lg px-6 py-3 text-sm font-medium transition-all duration-200 ${
                activeTab === "free"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon name="RiGiftLine" className="size-4 mr-2 inline" />
              {colorData.free_tab || "Free Colors"}
            </button>
            <button
              onClick={() => setActiveTab("paid")}
              className={`flex-1 rounded-lg px-6 py-3 text-sm font-medium transition-all duration-200 ${
                activeTab === "paid"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon name="RiVipCrownLine" className="size-4 mr-2 inline" />
              {colorData.paid_tab || "Premium Colors"}
            </button>
          </div>
        </div>

        {/* Color Count Info */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-muted/50 px-4 py-2 text-sm text-muted-foreground">
            <Icon name="RiPaletteLine" className="size-4" />
            {activeTab === "free"
              ? `${freeColors.length} ${colorData.free_count || "free colors"}`
              : `${paidColors.length} ${
                  colorData.paid_count || "premium colors"
                }`}
          </div>
        </div>

        {/* Colors Grid */}
        <div className="mx-auto max-w-6xl">
          {activeTab === "free" && (
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex size-10 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30">
                  <Icon
                    name="RiGiftLine"
                    className="size-5 text-green-600 dark:text-green-400"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-green-700 dark:text-green-300">
                    {colorData.free_title || "Free Wplace.live Colors"}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {colorData.free_description ||
                      "Available to all users without payment"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "paid" && (
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/30">
                  <Icon
                    name="RiVipCrownLine"
                    className="size-5 text-amber-600 dark:text-amber-400"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-amber-700 dark:text-amber-300">
                    {colorData.paid_title || "Premium Wplace.live Colors"}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {colorData.paid_description ||
                      "Unlock with Droplets currency for enhanced creativity"}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {activeColors.map((color, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
              >
                {/* Color Preview */}
                <div className="mb-4 aspect-square overflow-hidden rounded-xl border-2 border-border">
                  <div
                    className="size-full transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor:
                        color.description === "transparent"
                          ? "transparent"
                          : color.description,
                      backgroundImage:
                        color.description === "transparent"
                          ? "linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)"
                          : undefined,
                      backgroundSize:
                        color.description === "transparent"
                          ? "20px 20px"
                          : undefined,
                      backgroundPosition:
                        color.description === "transparent"
                          ? "0 0, 0 10px, 10px -10px, -10px 0px"
                          : undefined,
                    }}
                  />
                </div>

                {/* Color Info */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground line-clamp-2 text-sm">
                    {color.title}
                  </h3>

                  {/* Hex Code */}
                  <div className="flex items-center justify-between gap-2">
                    <code className="rounded bg-muted px-2 py-1 text-xs font-mono text-muted-foreground">
                      {color.description}
                    </code>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        handleCopyColor(
                          color.description || "",
                          color.title || ""
                        )
                      }
                      className="size-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      {copiedColor === color.description ? (
                        <Icon
                          name="RiCheckLine"
                          className="size-3 text-green-500"
                        />
                      ) : (
                        <Icon name="RiFileCopy2Line" className="size-3" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Premium Badge */}
                {activeTab === "paid" && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-xs dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800">
                      <Icon name="RiVipCrown2Line" className="size-3 mr-1" />
                      Premium
                    </Badge>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Empty State */}
          {activeColors.length === 0 && (
            <div className="text-center py-16">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
                <Icon
                  name="RiPaletteLine"
                  className="size-8 text-muted-foreground"
                />
              </div>
              <p className="text-muted-foreground">
                {colorData.no_colors || "No colors available in this category."}
              </p>
            </div>
          )}
        </div>

        {/* Info Card */}
        <div className="mt-16 mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 p-8 md:p-12">
            <div className="relative z-10 text-center">
              <div className="mb-6 flex justify-center">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/20">
                  <Icon
                    name="RiColorFilterLine"
                    className="size-8 text-primary"
                  />
                </div>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-primary">
                {colorData.info_title || "Complete Color Collection"}
              </h3>
              <p className="mb-8 text-lg leading-relaxed text-foreground">
                {colorData.info_description ||
                  "Explore the full spectrum of colors available on Wplace.live. From basic free colors to premium options, find the perfect shade for your pixel art masterpiece."}
              </p>

              {/* Action Button */}
              <Button asChild>
                <a
                  href="https://wplace.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Icon name="RiBrushLine" className="size-4 mr-2" />
                  {colorData.start_painting || "Start Painting"}
                  <Icon
                    name="RiExternalLinkLine"
                    className="size-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              </Button>
            </div>

            {/* Background Decorations */}
            <div className="absolute top-4 left-4 opacity-10">
              <div className="size-32 rounded-full bg-gradient-to-br from-primary to-primary/50" />
            </div>
            <div className="absolute bottom-4 right-4 opacity-5">
              <div className="size-20 rounded-full bg-gradient-to-br from-primary to-primary/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
