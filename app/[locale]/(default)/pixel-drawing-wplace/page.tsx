// app/[locale]/(default)/pixel-drawing-wplace/page.tsx
import { getWplaceDrawingPixelPage } from "@/services/page";
import PixelArtEditorClient from "@/components/tools/PixelArtEditorClient"; // 导入新的客户端组件

const GalleryImgs = [
  // ... (保持你原有的 GalleryImgs 数据)
  {
    alt: "wplace art work",
    url: "https://pub-0005cd7d3d1f4f41812cc55cf2fb7e04.r2.dev/wplace-pic/wplace-draw-1.png",
  },
  {
    alt: "wplace art work",
    url: "https://pub-0005cd7d3d1f4f41812cc55cf2fb7e04.r2.dev/wplace-pic/wplace-draw-2.png",
  },
  {
    alt: "wplace art work",
    url: "https://pub-0005cd7d3d1f4f41812cc55cf2fb7e04.r2.dev/wplace-pic/wplace-draw-3.png",
  },
  {
    alt: "wplace art work",
    url: "https://pub-0005cd7d3d1f4f41812cc55cf2fb7e04.r2.dev/wplace-pic/wplace-draw-4.png",
  },
  {
    alt: "wplace art work",
    url: "https://pub-0005cd7d3d1f4f41812cc55cf2fb7e04.r2.dev/wplace-pic/wplace-draw-5.png",
  },
  {
    alt: "wplace art work",
    url: "https://pub-0005cd7d3d1f4f41812cc55cf2fb7e04.r2.dev/wplace-pic/wplace-draw-6.png",
  },
];

const FREE_COLORS = [
  // ... (保持你原有的 FREE_COLORS 数据)
  { name: "Black", hex: "#000000" },
  { name: "Dark Gray", hex: "#3c3c3c" },
  { name: "Gray", hex: "#787878" },
  { name: "Light Gray", hex: "#d2d2d2" },
  { name: "White", hex: "#ffffff" },
  { name: "Deep Red", hex: "#600018" },
  { name: "Red", hex: "#ed1c24" },
  { name: "Orange", hex: "#ff7f27" },
  { name: "Gold", hex: "#f6aa09" },
  { name: "Yellow", hex: "#f9dd3b" },
  { name: "Light Yellow", hex: "#fffabc" },
  { name: "Dark Green", hex: "#0eb968" },
  { name: "Green", hex: "#13e67b" },
  { name: "Light Green", hex: "#87ff5e" },
  { name: "Dark Teal", hex: "#0c816e" },
  { name: "Teal", hex: "#10ae82" },
  { name: "Light Teal", hex: "#13e1be" },
  { name: "Cyan", hex: "#60f7f2" },
  { name: "Dark Blue", hex: "#28509e" },
  { name: "Blue", hex: "#4093e4" },
  { name: "Indigo", hex: "#6b50f6" },
  { name: "Light Indigo", hex: "#99b1fb" },
  { name: "Dark Purple", hex: "#780c99" },
  { name: "Purple", hex: "#aa38b9" },
  { name: "Light Purple", hex: "#e09ff9" },
  { name: "Dark Pink", hex: "#cb007a" },
  { name: "Pink", hex: "#ec1f80" },
  { name: "Light Pink", hex: "#f38da9" },
  { name: "Dark Brown", hex: "#684634" },
  { name: "Brown", hex: "#95682a" },
  { name: "Beige", hex: "#f8b277" },
];
const PAID_COLORS = [
  // ... (保持你原有的 PAID_COLORS 数据)
  { name: "Medium Gray", hex: "#aaaaaa" },
  { name: "Dark Red", hex: "#a50e1e" },
  { name: "Light Red", hex: "#fa8072" },
  { name: "Dark Orange", hex: "#e45c1a" },
  { name: "Dark Goldenrod", hex: "#9c8431" },
  { name: "Goldenrod", hex: "#c5ad31" },
  { name: "Light Goldenrod", hex: "#e8d45f" },
  { name: "Dark Olive", hex: "#4a6b3a" },
  { name: "Olive", hex: "#5a944a" },
  { name: "Light Olive", hex: "#84c573" },
  { name: "Dark Cyan", hex: "#0f799f" },
  { name: "Light Cyan", hex: "#bbfaf2" },
  { name: "Light Blue", hex: "#7dc7ff" },
  { name: "Dark Indigo", hex: "#4d31b8" },
  { name: "Dark Slate Blue", hex: "#4a4284" },
  { name: "Slate Blue", hex: "#7a71c4" },
  { name: "Light Slate Blue", hex: "#b5aef1" },
  { name: "Dark Peach", hex: "#9b5249" },
  { name: "Peach", hex: "#d18078" },
  { name: "Light Peach", hex: "#fab6a4" },
  { name: "Light Brown", hex: "#dba463" },
  { name: "Dark Tan", hex: "#7b6352" },
  { name: "Tan", hex: "#9c846b" },
  { name: "Light Tan", hex: "#d6b594" },
  { name: "Dark Beige", hex: "#d18051" },
  { name: "Light Beige", hex: "#ffc5a5" },
  { name: "Dark Stone", hex: "#6d643f" },
  { name: "Stone", hex: "#948c6b" },
  { name: "Light Stone", hex: "#cdc59e" },
  { name: "Dark Slate", hex: "#333941" },
  { name: "Slate", hex: "#6d758d" },
  { name: "Light Slate", hex: "#b3b9d1" },
];

// 将 `async` 关键字保留在这里
export default async function PixelArtEditor({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getWplaceDrawingPixelPage(locale);
  // structuredData 数据在你的原始代码中没有定义，这里只是一个占位符。
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: t.seo.meta_title,
    description: t.seo.meta_description,
  };

  return (
    // 渲染客户端组件，并将数据作为 props 传递
    <PixelArtEditorClient
      t={t}
      structuredData={structuredData}
      GalleryImgs={GalleryImgs}
      FREE_COLORS={FREE_COLORS}
      PAID_COLORS={PAID_COLORS}
    />
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  let canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/pixel-drawing-wplace`;

  if (locale !== "en") {
    canonicalUrl = `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/pixel-drawing-wplace`;
  }

  const page = await getWplaceDrawingPixelPage(locale);

  return {
    title: page.seo.meta_title,
    description: page.seo.meta_description,
    keywords: page.seo.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
  };
}
