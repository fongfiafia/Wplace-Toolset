import DownDetect from "@/components/down-detect";
import { getDownDetectorPage } from "@/services/page";

export default async function WplaceStatusPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getDownDetectorPage(locale);

  return (
    <div className="container relative">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {page.subtitle}
          </p>
        </header>
        
        <section aria-label="Service Status Monitor" className="mx-auto mt-16 max-w-2xl">
          <DownDetect />
        </section>

        <section className="mx-auto mt-24 max-w-5xl">
          <div className="grid gap-x-12 gap-y-16 lg:grid-cols-2">
            <div className="service-section">
              <h2 className="text-2xl font-semibold tracking-tight">{page.how_it_works.title}</h2>
              <div className="mt-6 space-y-6 text-base leading-7 text-muted-foreground">
                {page.how_it_works.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
            
            <div className="service-section">
              <h2 className="text-2xl font-semibold tracking-tight">{page.what_we_monitor.title}</h2>
              <div className="mt-6 grid gap-6">
                {page.what_we_monitor.services.map((service, i) => (
                  <div key={i} className="service-item">
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="mt-2 text-muted-foreground">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-24 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight text-center">{page.faq.title}</h2>
          <div className="mt-10 space-y-8 border-t border-gray-200 pt-10">
            {page.faq.items.map((item, i) => (
              <div key={i} className="faq-item">
                <h3 className="font-semibold">{item.q}</h3>
                <h4 className="mt-2 text-muted-foreground">{item.a}</h4>
              </div>
            ))}
          </div>
        </section>
        
        <footer className="mx-auto mt-24 max-w-3xl text-center">
          <div className="text-sm text-muted-foreground">
            <p>{page.footer.automated_by}</p>
            <p className="mt-2">{page.footer.updates_frequency}</p>
            <p className="mt-4">
              {page.footer.support_text} <a href="mailto:support@wplace.live" className="font-medium text-primary hover:underline">{page.footer.support_link_text}</a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}





export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getDownDetectorPage(locale);

  let canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/wplace-down-detector`;

  if (locale !== "en") {
    canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/wplace-down-detector`;
  }



  return {
    title: page.seo.meta_title,
    description: page.seo.meta_description,
    keywords: page.seo.keywords,
    openGraph: {
      title: "Wplace Down Detector - Service Status Monitor",
      description: "Real-time monitoring of Wplace.live services. Check system health, response times, and service availability.",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: "Wplace Down Detector",
      description: "Real-time status monitor for Wplace.live services",
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}