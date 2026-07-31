/** Shared types for the Mission Generation System libraries. */

export type LibraryId = string;

export type LocationId =
  | "airport"
  | "office"
  | "coffee-shop"
  | "supermarket"
  | "hotel"
  | "train-station"
  | "library"
  | "gym"
  | "apartment"
  | "restaurant"
  | "coworking";

export type CharacterRole =
  | "manager"
  | "hr"
  | "coworker"
  | "friend"
  | "roommate"
  | "landlord"
  | "barista"
  | "waiter"
  | "receptionist"
  | "stranger"
  | "customer";

export type ObjectiveId =
  | "arrive-on-time"
  | "buy-something"
  | "solve-misunderstanding"
  | "prepare-presentation"
  | "find-apartment"
  | "catch-flight"
  | "finish-meeting"
  | "return-package"
  | "book-hotel"
  | "meet-someone";

export type EventId =
  | "delay"
  | "lost-wallet"
  | "wrong-order"
  | "dead-battery"
  | "heavy-rain"
  | "schedule-change"
  | "card-declined"
  | "wrong-address"
  | "elevator-broken"
  | "queue-too-long";

export type MechanicId =
  | "find"
  | "spot"
  | "listen"
  | "memory"
  | "arrange"
  | "reply"
  | "route"
  | "spend"
  | "accept-decline"
  | "prioritize";

export type ResourceDef = {
  id: string;
  label: string;
  value: number;
  unit?: string;
  hud?: boolean;
};

export type FindItem = {
  primary: string;
  secondary?: string;
  tertiary?: string;
  correct?: boolean;
};

export type LocationDef = {
  id: LocationId;
  name: string;
  setting: string;
  accent: string;
  roles: CharacterRole[];
  objectives: ObjectiveId[];
  events: EventId[];
  themes: string[];
  situations: string[];
  resources: ResourceDef[];
  findPrompts: { prompt: string; items: FindItem[] }[];
  spotDocs: {
    title: string;
    prompt: string;
    lines: { text: string; mistake?: boolean }[];
  }[];
  listenClips: { source: string; heard: string }[];
  memoryCards: { label: string; value: string; prompt: string }[];
  arrangeSets: {
    prompt: string;
    items: { id: string; text: string }[];
    correctOrder: string[];
  }[];
};

export type CharacterDef = {
  role: CharacterRole;
  names: string[];
  apps: Array<"imessage" | "whatsapp" | "slack">;
  openers: string[];
  tones: string[];
};

export type ObjectiveDef = {
  id: ObjectiveId;
  title: string;
  goal: string;
  teaser: string;
  locations: LocationId[];
  emotion: import("@/lib/lego").MissionEmotion;
  curiosity: string[];
  decisionPrompts: {
    prompt: string;
    options: { label: string; flag: string; spend?: { id: string; delta: number } }[];
  }[];
  successFlags: string[];
  reflect: {
    lookingBack: string[];
    quotes: string[];
    altOutcomes: string[];
  };
};

export type UnexpectedEventDef = {
  id: EventId;
  label: string;
  hookBody: string;
  tension: string[];
  locations: LocationId[] | "*";
  effects: { id: string; delta: number }[];
  decision?: {
    prompt: string;
    options: { label: string; flag: string; spend?: { id: string; delta: number } }[];
  };
};

export type MechanicDef = {
  id: MechanicId;
  category: import("@/lib/lego").MiniGameCategory;
  verb: string;
  /** Which scene builders can use this */
  slot: "minigame" | "decision" | "either";
};

export type VocabThemeDef = {
  id: string;
  label: string;
  pointIds: string[];
};

export type ExpressionSituationDef = {
  id: string;
  label: string;
  pointIds: string[];
};

export type MissionRecipe = {
  seed: string;
  location: LocationDef;
  city: import("./cities").CityDef;
  objective: ObjectiveDef;
  characters: { def: CharacterDef; name: string }[];
  events: UnexpectedEventDef[];
  mechanics: MechanicDef[];
  vocabThemeIds: string[];
  expressionSituationIds: string[];
  languageIds: string[];
};
