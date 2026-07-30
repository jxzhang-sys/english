import type { Episode, LanguagePoint } from "@/lib/types";
import { assembleMission } from "@/lib/mission-generator";
import { apartmentLondon } from "./apartment-london";
import { beatTheRain } from "./beat-the-rain";
import { delayedFlight } from "./delayed-flight";
import { designReview } from "./design-review";

/** Hand-authored reference missions. */
export const episodes: Episode[] = [
  beatTheRain,
  apartmentLondon,
  delayedFlight,
  designReview,
];

export function getEpisode(slug: string): Episode | undefined {
  const authored = episodes.find((e) => e.slug === slug);
  if (authored) return authored;

  // Generated missions: /episodes/gen-{seed}
  if (slug.startsWith("gen-")) {
    const seed = decodeURIComponent(slug.slice(4));
    if (!seed) return undefined;
    try {
      return assembleMission(seed);
    } catch (error) {
      console.error("Failed to assemble mission", seed, error);
      return undefined;
    }
  }

  return undefined;
}

export function getAllLanguage(): {
  point: LanguagePoint;
  episodeSlug: string;
  episodeTitle: string;
}[] {
  const seen = new Set<string>();
  const out: {
    point: LanguagePoint;
    episodeSlug: string;
    episodeTitle: string;
  }[] = [];

  for (const episode of episodes) {
    for (const point of episode.language) {
      if (seen.has(point.id)) continue;
      seen.add(point.id);
      out.push({
        point,
        episodeSlug: episode.slug,
        episodeTitle: episode.title,
      });
    }
  }
  return out;
}

export function findLanguage(
  episode: Episode,
  languageId: string,
): LanguagePoint | undefined {
  return episode.language.find((e) => e.id === languageId);
}

export function episodeLanguageIds(episode: Episode): string[] {
  const { growth } = episode;
  return [
    ...growth.vocabularyIds,
    ...growth.collocationIds,
    ...growth.expressionIds,
    growth.grammarId,
    ...growth.recycleIds,
  ];
}
