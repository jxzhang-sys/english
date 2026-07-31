import { atlasNodes } from "@/data/life-atlas";
import { getCity } from "@/data/libraries";
import { flagPersonality, getPersonality, personalities } from "@/data/personalities";
import type { MissionState } from "./mission";
import { resolveMoments } from "./mission";
import { describeFlags } from "./mission-flags";
import type {
  Episode,
  JournalEntry,
  MemoryPage,
  PersonalityEvidence,
  PersonalityId,
} from "./types";

function firstPerson(sentence: string) {
  return sentence
    .replace(/^You\b/, "I")
    .replace(/\byour\b/gi, "my")
    .replace(/\byou\b/gi, "I");
}

function sentenceHash(parts: string[]) {
  let value = 0;
  for (const char of parts.join("|")) value = (value * 31 + char.charCodeAt(0)) >>> 0;
  return value;
}

export function buildPersonalityEvidence(state: MissionState): PersonalityEvidence[] {
  const evidence: PersonalityEvidence[] = [];
  const seen = new Set<PersonalityId>();
  const descriptions = describeFlags(state.flags);

  state.flags.forEach((flag, index) => {
    const personalityId = flagPersonality[flag];
    if (!personalityId || seen.has(personalityId)) return;
    const decision = [...state.decisions].reverse().find((item) => item.flag === flag);
    evidence.push({
      personalityId,
      flag,
      reason: descriptions[index] ?? flag.replace(/-/g, " "),
      decision: decision?.label,
    });
    seen.add(personalityId);
  });

  return evidence.slice(0, 3);
}

export function writeJournal(
  episode: Episode,
  state: MissionState,
  cityName: string,
  quote: string,
): JournalEntry {
  const described = describeFlags(state.flags).map(firstPerson);
  const moments = resolveMoments(episode.mission, state);
  const variants = [
    `Today in ${cityName}, I had one clear job: ${episode.mission.goal.toLowerCase()}.`,
    `${cityName} gave me a small life problem today: ${episode.mission.goal.toLowerCase()}.`,
    `I spent part of today in ${cityName}, trying to ${episode.mission.goal.toLowerCase()}.`,
  ];
  const hash = sentenceHash([episode.slug, state.endingId ?? "", ...state.flags]);
  const opening = variants[hash % variants.length]!;
  const choice = described.at(-1) ?? "I kept moving even when the answer was not obvious.";
  const remembered = moments[0]
    ? `I will remember ${moments[0].title.toLowerCase()}.`
    : "The smallest decision changed the shape of the day.";

  return {
    title: `A day in ${cityName}`,
    body: `${opening} ${choice} ${remembered}`,
    closingLine: quote || "I found out what I do when the world does not wait.",
  };
}

export function buildLifeRecord(
  episode: Episode,
  state: MissionState,
  completedAt = new Date(),
): MemoryPage {
  const moments = resolveMoments(episode.mission, state);
  const endingScene = state.endingId ? episode.scenes[state.endingId] : undefined;
  const endingTitle =
    endingScene?.ui === "reflect"
      ? "Looking back…"
      : endingScene?.ui === "ending"
        ? endingScene.title
        : episode.title;
  const quote =
    endingScene?.ui === "reflect"
      ? endingScene.quote
      : endingScene?.ui === "ending"
        ? endingScene.text
        : episode.teaser;
  const languageIds = [...new Set(moments.flatMap((moment) => moment.languageIds))];
  const expressionIds = languageIds.filter(
    (id) => episode.language.find((point) => point.id === id)?.kind === "expression",
  );
  const vocabularyIds = languageIds.filter(
    (id) => episode.language.find((point) => point.id === id)?.kind === "vocabulary",
  );
  const city = getCity(episode.mission.progression.cityId);
  const personalityEvidence = buildPersonalityEvidence(state);
  const primaryPersonality = personalityEvidence[0]
    ? getPersonality(personalityEvidence[0].personalityId)
    : undefined;

  return {
    id: `${episode.slug}-${completedAt.getTime()}`,
    episodeSlug: episode.slug,
    title: episode.title,
    location: episode.mission.location,
    dateISO: completedAt.toISOString(),
    endingTitle,
    endingId: state.endingId,
    quote,
    trait: state.trait,
    momentTitles: moments.map((moment) => moment.title),
    languageIds,
    expressionIds,
    vocabularyIds,
    flags: state.flags,
    hiddenAchieved: state.hiddenAchieved,
    hiddenReveal: state.hiddenAchieved
      ? episode.mission.hidden.revealTitle
      : undefined,
    checkpointIds: episode.mission.checkpoints,
    progression: {
      ...episode.mission.progression,
      cityName: city.name,
      country: city.country,
    },
    snapshot: {
      caption: moments[0]?.title ?? episode.mission.progression.situation,
      ...episode.mission.progression.visual,
    },
    emotionalTakeaway: primaryPersonality
      ? `${primaryPersonality.name}: ${primaryPersonality.description}`
      : state.trait ?? "You kept living through the uncertainty.",
    journal: writeJournal(episode, state, city.name, quote),
    personalityEvidence,
  };
}

export function normalizeLifeRecord(memory: MemoryPage): MemoryPage {
  if (memory.progression) return memory;
  const location = memory.location.toLowerCase();
  const city =
    location.includes("amsterdam")
      ? getCity("amsterdam")
      : location.includes("london") || location.includes("heathrow")
        ? getCity("london")
        : getCity("london");
  const branch =
    memory.episodeSlug.includes("flight")
      ? "travel"
      : memory.episodeSlug.includes("design")
        ? "career"
        : memory.episodeSlug.includes("apartment")
          ? "living-abroad"
          : "daily-life";
  const atlasNodeId =
    branch === "travel"
      ? "travel-departure"
      : branch === "career"
        ? "career-speak-up"
        : branch === "living-abroad"
          ? "abroad-first-key"
          : "daily-capable";

  return {
    ...memory,
    progression: {
      branch,
      cityId: city.id,
      cityName: city.name,
      country: city.country,
      locationId: "city",
      situation: memory.title,
      difficulty: "Stretch",
      atlasNodeId,
      visual: {
        symbol: city.symbol,
        accent: city.accent,
        backdrop: city.backdrop,
      },
    },
    snapshot: memory.snapshot ?? {
      caption: memory.momentTitles[0] ?? memory.title,
      symbol: city.symbol,
      accent: city.accent,
      backdrop: city.backdrop,
    },
    expressionIds: memory.expressionIds ?? [],
    vocabularyIds: memory.vocabularyIds ?? memory.languageIds,
    emotionalTakeaway: memory.emotionalTakeaway ?? memory.trait,
    personalityEvidence: memory.personalityEvidence ?? [],
  };
}

export function aggregateLife(input: MemoryPage[]) {
  const memories = input.map(normalizeLifeRecord);
  const unlockedNodeIds = new Set(
    memories.map((memory) => memory.progression!.atlasNodeId),
  );
  const revealedNodeIds = new Set(unlockedNodeIds);
  for (const node of atlasNodes) {
    if (!node.parentId || unlockedNodeIds.has(node.parentId)) revealedNodeIds.add(node.id);
  }

  const evidenceRuns = new Map<string, PersonalityEvidence[]>();
  for (const memory of memories) {
    const key = `${memory.episodeSlug}:${memory.endingId ?? memory.endingTitle}`;
    if (!evidenceRuns.has(key)) evidenceRuns.set(key, memory.personalityEvidence ?? []);
  }
  const personalityCounts = new Map<PersonalityId, number>();
  for (const evidence of evidenceRuns.values()) {
    for (const item of evidence) {
      personalityCounts.set(
        item.personalityId,
        (personalityCounts.get(item.personalityId) ?? 0) + 1,
      );
    }
  }
  const personalityProfile = personalities
    .map((definition) => ({
      definition,
      evidenceCount: personalityCounts.get(definition.id) ?? 0,
      evidence: memories
        .flatMap((memory) => memory.personalityEvidence ?? [])
        .filter((item) => item.personalityId === definition.id),
    }))
    .sort((a, b) => b.evidenceCount - a.evidenceCount);

  const cityGroups = new Map<string, MemoryPage[]>();
  for (const memory of memories) {
    const id = memory.progression!.cityId;
    cityGroups.set(id, [...(cityGroups.get(id) ?? []), memory]);
  }

  return {
    memories,
    unlockedNodeIds,
    revealedNodeIds,
    personalityProfile,
    cityGroups,
  };
}
