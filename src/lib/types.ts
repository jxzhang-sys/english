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

export type LifeBranch =
  | "career"
  | "travel"
  | "relationships"
  | "daily-life"
  | "living-abroad";

export type LifeDifficulty = "Everyday" | "Stretch" | "High stakes";

export type PersonalityId =
  | "curious-explorer"
  | "thoughtful-communicator"
  | "reliable-colleague"
  | "calm-under-pressure"
  | "brave-traveler";

export type MissionProgressionMeta = {
  branch: LifeBranch;
  cityId: string;
  locationId: string;
  situation: string;
  difficulty: LifeDifficulty;
  atlasNodeId: string;
  visual: {
    symbol: string;
    accent: string;
    backdrop: string;
  };
};

export type PersonalityEvidence = {
  personalityId: PersonalityId;
  flag: string;
  reason: string;
  decision?: string;
};

export type JournalEntry = {
  title: string;
  body: string;
  closingLine: string;
};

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
  endingId?: string;
  progression?: MissionProgressionMeta & {
    cityName: string;
    country: string;
  };
  snapshot?: {
    caption: string;
    symbol: string;
    accent: string;
    backdrop: string;
  };
  expressionIds?: string[];
  vocabularyIds?: string[];
  emotionalTakeaway?: string;
  journal?: JournalEntry;
  personalityEvidence?: PersonalityEvidence[];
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
