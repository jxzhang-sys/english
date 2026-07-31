import type { MemoryPage, StoredProgress } from "./types";
import type { MissionState } from "./mission";

const KEY = "life-in-english:progress:v4";

const empty = (): StoredProgress => ({
  completedSlugs: [],
  collectedLanguageIds: [],
  resumeBeatBySlug: {},
  firstSeenIn: {},
  memories: [],
  lastRunBySlug: {},
});

function canUseStorage() {
  return typeof window !== "undefined" && !!window.localStorage;
}

export function loadProgress(): StoredProgress {
  if (!canUseStorage()) return empty();
  try {
    const raw =
      localStorage.getItem(KEY) ??
      localStorage.getItem("life-in-english:progress:v3") ??
      localStorage.getItem("life-in-english:progress:v2");
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Partial<StoredProgress> & {
      collectedExpressionIds?: string[];
    };
    return {
      completedSlugs: parsed.completedSlugs ?? [],
      collectedLanguageIds:
        parsed.collectedLanguageIds ?? parsed.collectedExpressionIds ?? [],
      resumeBeatBySlug: parsed.resumeBeatBySlug ?? {},
      firstSeenIn: parsed.firstSeenIn ?? {},
      memories: (parsed.memories ?? []).map((memory) => ({
        ...memory,
        momentTitles: memory.momentTitles ?? [],
        languageIds: memory.languageIds ?? [],
        flags: memory.flags ?? [],
        checkpointIds: memory.checkpointIds ?? [],
      })),
      lastRunBySlug: parsed.lastRunBySlug ?? {},
    };
  } catch {
    return empty();
  }
}

export function saveProgress(progress: StoredProgress) {
  if (!canUseStorage()) return;
  localStorage.setItem(KEY, JSON.stringify(progress));
}

export function markEpisodeCompleted(slug: string) {
  const progress = loadProgress();
  if (!progress.completedSlugs.includes(slug)) {
    progress.completedSlugs.push(slug);
  }
  delete progress.resumeBeatBySlug[slug];
  saveProgress(progress);
  return progress;
}

export function setResumeBeat(slug: string, beatId: string) {
  const progress = loadProgress();
  progress.resumeBeatBySlug[slug] = beatId;
  saveProgress(progress);
  return progress;
}

export function collectLanguage(languageId: string, episodeSlug: string) {
  const progress = loadProgress();
  if (!progress.collectedLanguageIds.includes(languageId)) {
    progress.collectedLanguageIds.push(languageId);
    progress.firstSeenIn[languageId] = episodeSlug;
    saveProgress(progress);
  }
  return progress;
}

export function collectEpisodeLanguage(
  languageIds: string[],
  episodeSlug: string,
) {
  const progress = loadProgress();
  for (const id of languageIds) {
    if (!progress.collectedLanguageIds.includes(id)) {
      progress.collectedLanguageIds.push(id);
      progress.firstSeenIn[id] = episodeSlug;
    }
  }
  saveProgress(progress);
  return progress;
}

export function isEpisodeCompleted(slug: string) {
  return loadProgress().completedSlugs.includes(slug);
}

export function saveMissionRun(slug: string, state: MissionState) {
  const progress = loadProgress();
  progress.lastRunBySlug[slug] = {
    flags: state.flags,
    resources: state.resources,
    momentsUnlocked: state.momentsUnlocked,
    endingId: state.endingId,
    hiddenAchieved: state.hiddenAchieved,
    trait: state.trait,
    decisions: state.decisions,
  };
  saveProgress(progress);
  return progress;
}

export function saveMemory(page: MemoryPage) {
  const progress = loadProgress();
  const existing = progress.memories.findIndex((m) => m.id === page.id);
  if (existing >= 0) {
    progress.memories[existing] = page;
  } else {
    progress.memories.unshift(page);
  }
  saveProgress(progress);
  return progress;
}

export function clearResume(slug: string) {
  const progress = loadProgress();
  delete progress.resumeBeatBySlug[slug];
  saveProgress(progress);
}
