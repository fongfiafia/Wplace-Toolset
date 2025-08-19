"use client";

import { Badge } from "@/components/ui/badge";
import { WplaceLeaderboardPage } from "@/types/pages/wplace-leaderboard";

interface WplaceLeaderboardSEOSectionProps {
  seoData: WplaceLeaderboardPage["seo_section"];
}

export default function WplaceLeaderboardSEOSection({
  seoData,
}: WplaceLeaderboardSEOSectionProps) {
  return (
    <div className="container mx-auto px-4 py-16 space-y-16">
      {/* What is Wplace Leaderboard Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <Badge variant="outline" className="text-primary border-primary/20">
            {seoData.about.badge}
          </Badge>
          <h2 className="text-3xl font-bold">{seoData.about.title}</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {seoData.about.description}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
          {seoData.about.items.map((item, index) => (
            <div
              key={index}
              className="space-y-4 p-6 rounded-lg border bg-card"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <Badge variant="outline" className="text-primary border-primary/20">
            {seoData.faq.badge}
          </Badge>
          <h2 className="text-3xl font-bold">{seoData.faq.title}</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {seoData.faq.description}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          {seoData.faq.items.map((faq, index) => (
            <div
              key={index}
              className="space-y-3 p-6 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
            >
              <h3 className="text-lg font-semibold text-primary">
                {faq.question}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
