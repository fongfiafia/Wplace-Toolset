import { getWplaceLeaderboardPage } from "@/services/page";
import WplaceLeaderboard from "@/components/blocks/wplace-leaderboard";

export default async function WplaceLeaderboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getWplaceLeaderboardPage(locale);

  return <WplaceLeaderboard page={page} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = await getWplaceLeaderboardPage(locale);

  return {
    title: page.seo.meta_title,
    description: page.seo.meta_description,
    keywords: page.seo.keywords,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_WEB_URL}/${locale}/wplace-leaderboard`,
    },
  };
}
