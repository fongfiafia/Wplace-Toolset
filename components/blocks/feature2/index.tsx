"use client";

import { Badge } from "@/components/ui/badge";
import Icon from "@/components/icon";
import { Section as SectionType } from "@/types/blocks/section";
import { useState } from "react";

export default function Feature2({ section }: { section: SectionType }) {
  if (section.disabled) {
    return null;
  }

  const [activeStep, setActiveStep] = useState(0);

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
          <h2 className="mb-6 text-4xl font-bold lg:text-5xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {section.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {section.description}
          </p>
        </div>

        {/* Interactive Steps */}
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 md:gap-8">
            {section.items?.map((item, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeStep === i
                    ? "border-primary/30 bg-gradient-to-r from-primary/10 to-primary/5 shadow-lg shadow-primary/10"
                    : "border-border bg-card/50 hover:border-primary/20 hover:bg-card/80"
                }`}
                onMouseEnter={() => setActiveStep(i)}
              >
                {/* Step Number */}
                <div className="absolute -top-3 -left-3 z-10">
                  <div
                    className={`flex size-12 items-center justify-center rounded-full border-4 border-background font-bold text-lg transition-colors ${
                      activeStep === i
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground group-hover:bg-primary/20"
                    }`}
                  >
                    {i + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 md:p-10">
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    {item.icon && (
                      <div
                        className={`flex size-16 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                          activeStep === i
                            ? "bg-primary/20 text-primary"
                            : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                        }`}
                      >
                        <Icon name={item.icon} className="size-8" />
                      </div>
                    )}

                    {/* Text Content */}
                    <div className="flex-1">
                      <h3
                        className={`mb-3 text-xl font-semibold transition-colors md:text-2xl ${
                          activeStep === i ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-6 h-1 w-full bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ease-out ${
                        activeStep === i
                          ? "bg-gradient-to-r from-primary to-primary/70 w-full"
                          : "bg-muted-foreground/20 w-0 group-hover:w-1/3"
                      }`}
                    />
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <div className="size-24 rounded-full bg-gradient-to-br from-primary to-primary/50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
