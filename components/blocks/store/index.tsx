"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Icon from "@/components/icon";
import { Section as SectionType } from "@/types/blocks/section";
import { useState } from "react";

export default function Store({ section }: { section: SectionType }) {
  if (section.disabled) {
    return null;
  }

  // Access internationalized content
  const sectionData = section as any; // Type assertion for additional properties
  const currency = sectionData.currency || {};
  const pricing = sectionData.pricing || {};
  const messages = sectionData.messages || {};

  // Separate items by category
  const earningMethods =
    section.items?.filter((item) => item.label === "earning") || [];
  const storeItems =
    section.items?.filter((item) => item.label === "store") || [];
  const profileItems =
    section.items?.filter((item) => item.label === "profile") || [];
  const flagItems =
    section.items?.filter((item) => item.label === "flag") || [];

  const [activeCategory, setActiveCategory] = useState("earning");

  // Get category configs from section data
  const categoryConfigs = section.buttons || [];

  const categories = [
    {
      id: "earning",
      title: categoryConfigs[0]?.title || "Earn Droplets",
      items: earningMethods,
      icon: "RiCoinsFill",
    },
    {
      id: "store",
      title: categoryConfigs[1]?.title || "Items Store",
      items: storeItems,
      icon: "RiStore2Fill",
    },
    {
      id: "profile",
      title: categoryConfigs[2]?.title || "Profile",
      items: profileItems,
      icon: "RiUserSettingsFill",
    },
    {
      id: "flag",
      title: categoryConfigs[3]?.title || "Country Flags",
      items: flagItems,
      icon: "RiFlagFill",
    },
  ];

  const activeItems =
    categories.find((cat) => cat.id === activeCategory)?.items || [];

  return (
    <section
      id={section.name}
      className="py-24 bg-gradient-to-br from-primary/5 to-secondary/10"
    >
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
          <h2 className="mb-6 text-4xl font-bold lg:text-5xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {section.title}
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {section.description}
          </p>
        </div>

        {/* Droplets Currency Info */}
        <div className="mx-auto max-w-4xl mb-16">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-8 md:p-12">
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/20">
                  <Icon name="RiCoinsFill" className="size-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary">
                    {currency.title || "Droplets Currency"}
                  </h3>
                  <p className="text-muted-foreground">
                    {currency.subtitle || "Virtual currency for Wplace.live"}
                  </p>
                </div>
              </div>
              <p className="text-lg leading-relaxed text-foreground">
                {currency.description ||
                  "Droplets are the main virtual currency in Wplace.live, used to purchase items and enhance your pixel painting experience on the world map canvas."}
              </p>
            </div>
            {/* Decorative Elements */}
            <div className="absolute top-4 right-4 opacity-10">
              <div className="size-32 rounded-full bg-gradient-to-br from-primary to-primary/50" />
            </div>
            <div className="absolute bottom-4 right-16 opacity-5">
              <div className="size-24 rounded-full bg-gradient-to-br from-primary to-primary/30" />
            </div>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="mx-auto max-w-4xl mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className="flex items-center gap-2 px-6 py-3"
              >
                <Icon name={category.icon} className="size-4" />
                {category.title}
              </Button>
            ))}
          </div>
        </div>

        {/* Active Category Content */}
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeItems.map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card hover:shadow-lg hover:shadow-primary/10"
              >
                {/* Icon */}
                {item.icon && (
                  <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <Icon name={item.icon} className="size-8" />
                  </div>
                )}

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>

                  {/* Price Badge */}
                  {item.label === "store" ||
                  item.label === "profile" ||
                  item.label === "flag" ? (
                    <div className="flex items-center gap-2">
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        <Icon name="RiCoinsFill" className="size-3 mr-1" />
                        {item.title?.includes("Charges")
                          ? "500"
                          : "20,000"}{" "}
                        {pricing.droplets_suffix || "Droplets"}
                      </Badge>
                    </div>
                  ) : item.label === "earning" ? (
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="secondary"
                        className="bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
                      >
                        <Icon name="RiAddLine" className="size-3 mr-1" />
                        {pricing.earning_prefix || "+"}
                        {item.title?.includes("Paint") ? "1" : "500"}{" "}
                        {pricing.droplets_suffix || "Droplets"}
                      </Badge>
                    </div>
                  ) : null}
                </div>

                {/* Hover Effect */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-30 transition-opacity">
                  <Icon
                    name="RiArrowRightUpLine"
                    className="size-5 text-primary"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {activeItems.length === 0 && (
            <div className="text-center py-16">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
                <Icon
                  name="RiStore2Line"
                  className="size-8 text-muted-foreground"
                />
              </div>
              <p className="text-muted-foreground">
                {messages.no_items ||
                  "No items available in this category yet."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
