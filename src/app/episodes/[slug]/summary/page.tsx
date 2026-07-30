import { notFound } from "next/navigation";
import { TodaysGrowth } from "@/components/TodaysGrowth";
import { episodes, getEpisode } from "@/data/episodes";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;

export function generateStaticParams() {
  return episodes.map((episode) => ({ slug: episode.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const episode = getEpisode(slug);
  return {
    title: episode
      ? `Today's Growth · ${episode.title}`
      : "Today's Growth · Life in English",
  };
}

export default async function SummaryPage({ params }: Props) {
  const { slug } = await params;
  const episode = getEpisode(slug);
  if (!episode) notFound();
  return <TodaysGrowth episode={episode} />;
}
