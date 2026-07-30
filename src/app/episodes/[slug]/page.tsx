import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Reader } from "@/components/Reader";
import { getEpisode } from "@/data/episodes";

type Props = {
  params: Promise<{ slug: string }>;
};

/** Allow generated seeds like gen-2026-7-28-0-rain */
export const dynamicParams = true;

/** Generated + authored missions share one player. */
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const episode = getEpisode(slug);
  if (!episode) return { title: "Mission · Life in English" };
  return {
    title: `${episode.title} · Life in English`,
    description: episode.teaser,
  };
}

export default async function EpisodePage({ params }: Props) {
  const { slug } = await params;
  const episode = getEpisode(slug);
  if (!episode) notFound();
  return (
    <Suspense fallback={<div className="reader reader-life" />}>
      <Reader episode={episode} />
    </Suspense>
  );
}
