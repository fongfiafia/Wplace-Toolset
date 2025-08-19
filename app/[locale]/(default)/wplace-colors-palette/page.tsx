import { getColorsPalettePage } from "@/services/page";
import Colors from "@/components/blocks/colors";
import { Badge } from "@/components/ui/badge";

export default async function ColorsPalettePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getColorsPalettePage(locale);
  return (
    <div className="min-h-screen">
      <section className="bg-muted/50">
        <div className="container">
          <Colors section={page.section as any} />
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
  const page = await getColorsPalettePage(locale);
  return {
    title: page.seo.meta_title,
    description: page.seo.meta_description,
    keywords: page.seo.keywords,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/wplace-colors-palette`,
    },
  };
}
