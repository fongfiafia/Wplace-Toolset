import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Icon from "@/components/icon";
import Link from "next/link";
import { getToolsPage } from "@/services/page";
import PixelConverter from "@/components/tools/pixel-converter";

export default async function ImageToPixelPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const toolsData = await getToolsPage(locale);

  return (
    <div className="min-h-screen">
      <section className="py-20">
        <div className="container">
          <div className="text-center">
            <Badge
              variant="outline"
              className="mb-6 text-primary border-primary/20"
            >
              {toolsData.badge}
            </Badge>
            <h1 className="mb-6 text-4xl font-bold lg:text-6xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              {toolsData.title}
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground mb-8">
              {toolsData.description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 md:py-16 bg-muted/50">
        <div className="container">
          <PixelConverter t={toolsData.converter} />
        </div>
      </section>

      {/* Why Use */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-8 text-3xl font-bold">
            {toolsData.seo?.why.title}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {toolsData.seo?.why.items?.map((item: any, i: number) => (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10">
                  <Icon name={item.icon} className="size-6 text-primary" />
                </div>
                <div className="text-lg font-semibold mb-1"><h3>{item.title}  </h3></div>
                <div className="text-sm text-muted-foreground">
                  <h4>{item.description}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How To */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="mb-8 text-3xl font-bold">
            {toolsData.seo?.how.title}
          </h2>
          <ol className="space-y-3 list-decimal pl-5 text-muted-foreground">
            {toolsData.seo?.how.steps?.map((s: string, i: number) => (
              <li key={i}><h3>{s}</h3></li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-8 text-3xl font-bold">
            {toolsData.seo?.faq.title}
          </h2>
          <div className="space-y-4">
            {toolsData.seo?.faq.items?.map((qa: any, i: number) => (
              <div
                key={i}
                className="rounded-2xl border border-border p-5 bg-card"
              >
                <div className="font-semibold mb-1">
                  <h3>{qa.q}</h3></div>
                <div className="text-muted-foreground text-sm"><h4>{qa.a}</h4></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="text-center">
            <h2 className="mb-4 text-3xl font-bold">{toolsData.cta.title}</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground mb-8">
              {toolsData.cta.description}
            </p>
            <Button asChild size="lg">
              <Link href="https://wplace.live" target="_blank">
                <Icon name="RiExternalLinkLine" className="mr-2 size-4" />
                {toolsData.cta.button}
              </Link>
            </Button>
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
  const toolsData = await getToolsPage(locale);

    let canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/image-to-pixel-wplace`;

  if (locale !== "en") {
    canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/image-to-pixel-wplace`;
  }
  return {
    title: toolsData.title,
    description: toolsData.description,
    alternates: {
      canonical: canonicalUrl,
    },
    keywords:
      locale === "zh"
        ? "wplace工具, wplace.live工具, 像素艺术工具, 浏览器扩展, 自动化脚本"
        : "wplace tools, wplace.live tools, pixel art tools, browser extensions, automation scripts",
  };
}
