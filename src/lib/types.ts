export type LanguageKind =
  | "vocabulary"
  | "collocation"
  | "expression"
  | "grammar";

export type CefrLevel = "B2" | "C1";

export type LanguagePoint = {
  id: string;
  kind: LanguageKind;
  phrase: string;
  highlights?: string[];
  meaning: string;
  pronunciation?: string;
  usage: string;
  examples: string[];
  realLifeWhy: string;
  cefr: CefrLevel;
  ieltsBand: string;
};

export type Expression = LanguagePoint;

export type EpisodeGrowth = {
  objective: string;
  vocabularyIds: [string, string, string, string, string];
  collocationIds: [string, string, string];
  expressionIds: [string, string];
  grammarId: string;
  recycleIds: string[];
};

export type Episode = {
  slug: string;
  title: string;
  teaser: string;
  durationMinutes: number;
  setting: string;
  language: LanguagePoint[];
  growth: EpisodeGrowth;
  /** Micro Life Simulator mission definition */
  mission: import("./mission").MissionSpec;
  startSceneId: string;
  scenes: Record<string, import("./scenes").Scene>;
};

export type MemoryPage = {
  id: string;
  episodeSlug: string;
  title: string;
  location: string;
  dateISO: string;
  endingTitle: string;
  quote: string;
  trait?: string;
  momentTitles: string[];
  languageIds: string[];
  flags: string[];
  hiddenAchieved?: boolean;
  hiddenReveal?: string;
  checkpointIds: string[];
};

export type StoredProgress = {
  completedSlugs: string[];
  collectedLanguageIds: string[];
  /** episode slug -> last scene id */
  resumeBeatBySlug: Record<string, string>;
  firstSeenIn: Record<string, string>;
  memories: MemoryPage[];
  /** Last run state per episode for summary/replay */
  lastRunBySlug: Record<
    string,
    {
      flags: string[];
      resources: Record<string, number>;
      momentsUnlocked: string[];
      endingId?: string;
      hiddenAchieved?: boolean;
      trait?: string;
      decisions: { sceneId: string; label: string; flag?: string }[];
    }
  >;
};
