import { getBlueMarblePage } from "@/services/page";
import { Badge } from "@/components/ui/badge";
import { RiGithubLine } from "react-icons/ri";
import Icon from "@/components/icon";

export default async function BlueMarblePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getBlueMarblePage(locale);

  return (
    <div className="min-h-screen">
      <section className="py-14">
        <div className="container text-center">
          <Badge
            variant="outline"
            className="mb-6 text-primary border-primary/20"
          >
            Blue Marble
          </Badge>
          <h1 className="mb-4 text-4xl font-bold lg:text-6xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {page.hero.title}
          </h1>
          <p className="mx-auto max-w-3xl text-muted-foreground lg:text-lg">
            {page.hero.description}
          </p>
        </div>
      </section>

      <section className="py-10 bg-muted/50">
        <div className="container space-y-10">
          <div>
            <h2 className="mb-3 text-2xl font-bold">{page.overview.title}</h2>
            {page.overview.paragraphs.map((p, i) => (
              <p key={i} className="text-muted-foreground mb-3">
                {p}
              </p>
            ))}
            <div className="flex items-center gap-2">
              <Icon name="RiGithubLine" />{" "}
              <a
                href="https://github.com/SwingTheVine/Wplace-BlueMarble"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                BlueMarble
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="text-xl font-semibold mb-3">{page.learn.title}</h3>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              {page.learn.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </div>

          <div className="container">
            <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="mb-3 text-2xl font-bold">
                  Blue Marble PC Installation
                </h2>
                <div className="aspect-video rounded-2xl overflow-hidden border border-border">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/gg5oiJcftEc"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <div>
                <h2 className="mb-3 text-2xl font-bold">
                  Blue Marble Mobile Installation
                </h2>
                <div className="aspect-video rounded-2xl overflow-hidden border border-border">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube-nocookie.com/embed/yrN_u1lOg7I"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>

          {/* work flow */}

          <div className="border border-border bg-card p-8 rounded-2xl space-y-8 shadow-sm">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              Wplace Paint Best Workflow
            </h2>

            {/* Step 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-lg font-semibold">
                  <span className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm">
                    1
                  </span>
                  <h3>Convert Image to Pixel Art</h3>
                </div>
                <p className="text-sm leading-relaxed">
                  Use{" "}
                  <a href="/image-to-pixel-wplace" className="text-blue-600 underline">
                    converter tool
                  </a>{" "}
                    convert image into pixel art style and download it.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden border">
                <img
                  src="https://pub-0005cd7d3d1f4f41812cc55cf2fb7e04.r2.dev/wplace-pic/wplace-blue-mable-convert.png"
                  alt="Convert Image"
                  width={400}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-lg font-semibold">
                  <span className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm">
                    2
                  </span>
                  <h3>Locate Coordinates</h3>
                </div>
                <p className="text-sm leading-relaxed">
                  Find your target location on{" "}
                  <a
                    href="https://wplace.live"
                    className="text-blue-600 underline"
                  >
                    wplace.live
                  </a>{" "}
                  and note the coordinates where you want to place your pixel
                  art.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden border">
                <img
                  src="https://pub-0005cd7d3d1f4f41812cc55cf2fb7e04.r2.dev/wplace-pic/wplace-blue-marble-locate.png"
                  alt="Locate Coordinates"
                  width={400}
                  height={200}
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-lg font-semibold">
                  <span className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm">
                    3
                  </span>
                 <h4> Upload Template</h4>
                </div>
                <p className="text-sm leading-relaxed">
                  Click <span className="font-medium">“Upload Template”</span>{" "}
                  button in Blue Marble window, select your downloaded pixel art
                  file, and use the template overlay to accurately place pixels
                  on wplace.live.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                <img
                  src="https://pub-0005cd7d3d1f4f41812cc55cf2fb7e04.r2.dev/wplace-pic/wplace-blue-marble-fillin.png"
                  alt="Upload Template"
                  width={400}
                  height={250}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">
              {page.installation.title}
            </h3>
            <div className="grid gap-6 md:grid-cols-3">
              {page.installation.browsers.map((b, bi) => (
                <div
                  key={bi}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="font-semibold mb-2">{b.name}</div>
                  <ol className="list-decimal pl-5 space-y-3 text-muted-foreground">
                    {b.steps.map((s: any, si: number) => (
                      <li key={si}>
                        <div>
                          {(s.text || s).includes("BlueMarble.user.js") ? (
                            <a
                              href="https://github.com/SwingTheVine/Wplace-BlueMarble/blob/main/dist/BlueMarble.user.js"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline"
                            >
                              {s.text || s}
                            </a>
                          ) : (
                            s.text || s
                          )}
                        </div>
                        {s.img && (
                          <img
                            src={s.img}
                            alt={s.alt || "Blue Marble install step"}
                            className="mt-2 rounded-md border cursor-pointer hover:opacity-80 transition-opacity"
                          />
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">
              {page.template_instructions.title}
            </h3>
            <ol className="list-decimal pl-5 space-y-3 text-muted-foreground">
              {page.template_instructions.steps.map((s: any, i: number) => (
                <li key={i}>
                  <div>{s.text || s}</div>
                  {s.img && (
                    <img
                      src={s.img}
                      alt={s.alt || "Template instruction"}
                      className="mt-2 rounded-md border"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="text-xl font-semibold mb-3">
              {page.template_settings.title}
            </h3>
            <div className="space-y-3 text-muted-foreground">
              <div>
                <div className="font-medium">
                  {page.template_settings.transparent_pixels.title}
                </div>
                <p>{page.template_settings.transparent_pixels.description}</p>
              </div>
              <div>
                <div className="font-medium">
                  {page.template_settings.coordinates.title}
                </div>
                <p>{page.template_settings.coordinates.description}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">
              {page.versioning.title}
            </h3>
            <p className="text-muted-foreground mb-2">
              {page.versioning.description}
            </p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              {page.versioning.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">
              {page.licenses.title}
            </h3>
            <p className="text-muted-foreground">{page.licenses.description}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">{page.faq.title}</h3>
            <div className="space-y-3">
              {page.faq.items.map((qa, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-border bg-card p-4"
                >
                  <div className="font-medium">{qa.q}</div>
                  <div className="text-sm text-muted-foreground">{qa.a}</div>
                </div>
              ))}
            </div>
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
  const page = await getBlueMarblePage(locale);

  let canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/blue-marble`;

  if (locale !== "en") {
    canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/blue-marble`;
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
