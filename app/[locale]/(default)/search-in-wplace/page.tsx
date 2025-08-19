import { Badge } from "@/components/ui/badge";
import { getGeocodePage } from "@/services/page";
import GeocodeClient from "@/components/tools/geocode-client";

export default async function SearchInWplacePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getGeocodePage(locale);

  return (
    <div className="min-h-screen">
      <section className="py-14">
        <div className="container text-center">
          <Badge
            variant="outline"
            className="mb-6 text-primary border-primary/20"
          >
            Search
          </Badge>
          <h1 className="mb-4 text-4xl font-bold lg:text-6xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {page.title}
          </h1>
          <p className="mx-auto max-w-3xl text-muted-foreground lg:text-lg">
            {page.subtitle}
          </p>
        </div>
      </section>

      <section className="py-10 bg-muted/50">
        <div className="container">
          <GeocodeClient t={page} />
        </div>
      </section>

      {/* What */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-4 text-2xl font-bold">{page.what?.title}</h2>
          <p className="max-w-3xl text-muted-foreground">
            {page.what?.description}
          </p>
        </div>
      </section>

      {/* How */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="mb-4 text-2xl font-bold">{page.how?.title}</h2>
          <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
            {page.how?.steps?.map((s: string, i: number) => (
              <li key={i}>
                <h3>{s}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-4 text-2xl font-bold">{page.why?.title}</h2>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            {page.why?.bullets?.map((b: string, i: number) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <h2 className="mb-6 text-2xl font-bold">{page.faq.title}</h2>
          <div className="space-y-4">
            {page.faq.items.map((qa, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <div className="font-semibold mb-1">
                  <h3>{qa.q}</h3>
                </div>
                <div className="text-sm text-muted-foreground">
                  <h4>{qa.a}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getGeocodePage(locale);

  let canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/search-in-wplace`;

  if (locale !== "en") {
    canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/search-in-wplace`;
  }

  return {
    title: page.seo.meta_title,
    description: page.seo.meta_description,
    keywords: page.seo.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}
