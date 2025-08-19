"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Icon from "@/components/icon";
import { Section as SectionType } from "@/types/blocks/section";
import Link from "next/link";

export default function Community({ section }: { section: SectionType }) {
  if (section.disabled) {
    return null;
  }

  // Access internationalized content
  const sectionData = section as any;
  const platforms = sectionData.platforms || {};

  return (
    <section
      id={section.name}
      className="py-24 bg-gradient-to-br from-secondary/10 via-background to-primary/5"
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

        {/* Community Platforms Grid */}
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {section.items?.map((item, i) => (
              <Link
                key={i}
                href={item.url || "#"}
                target={item.target || "_blank"}
                className="group"
              >
                <div className="relative overflow-hidden rounded-3xl border border-border bg-card/50 p-8 transition-all duration-300 hover:border-primary/30 hover:bg-card hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2">
                  {/* Icon */}
                  {item.icon && (
                    <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                      <Icon name={item.icon} className="size-10" />
                    </div>
                  )}

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>

                    {/* Platform-specific badges */}
                    {item.label && (
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className={`text-xs ${
                            item.label === "discord"
                              ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400"
                              : item.label === "reddit"
                              ? "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400"
                              : item.label === "instagram"
                              ? "bg-pink-100 text-pink-700 dark:bg-pink-900/20 dark:text-pink-400"
                              : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                          }`}
                        >
                          {platforms[item.label] || item.label}
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Hover Effect Arrow */}
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-60 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                    <Icon
                      name="RiExternalLinkLine"
                      className="size-5 text-primary"
                    />
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <div className="size-24 rounded-full bg-gradient-to-br from-primary to-primary/50" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Additional Info Section */}

        {/* Stats or Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 rounded-2xl bg-primary/10 px-8 py-4 text-primary">
            <Icon name="RiHeartFill" className="size-5" />
            <span className="font-medium">
              {platforms.cta_message ||
                "Be part of the most creative pixel art community!"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
