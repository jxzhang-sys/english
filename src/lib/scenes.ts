import type { LanguagePoint } from "./types";
import type { ActionEffect } from "./mission";

export type SceneAction = {
  label: string;
  next: string;
  /** Soft outcome tag — also applied as a flag effect */
  flag?: string;
  effects?: ActionEffect[];
  /** Hide unless resource meets minimum */
  needs?: { resource: string; min: number };
  /** Hide unless resource is at or below max */
  needsMax?: { resource: string; max: number };
  /** Show only when flag is present (or absent if equals: false) */
  when?: { flag: string; equals?: boolean };
};

export type ChatMessage = {
  id: string;
  from: "them" | "you" | "system";
  text: string;
  languageIds?: string[];
};

export type SceneBase = {
  id: string;
  languageIds?: string[];
};

export type LockScreenScene = SceneBase & {
  ui: "lockscreen";
  time: string;
  date: string;
  subtitle?: string;
  notification?: { app: string; title: string; body: string };
  next: string;
};

export type NotificationScene = SceneBase & {
  ui: "notification";
  app: string;
  title: string;
  body: string;
  time?: string;
  next: string;
};

export type ChatScene = SceneBase & {
  ui: "chat";
  app?: "imessage" | "whatsapp" | "slack";
  title: string;
  subtitle?: string;
  messages: ChatMessage[];
  replies?: SceneAction[];
  next?: string;
};

export type EmailScene = SceneBase & {
  ui: "email";
  from: string;
  to: string;
  subject: string;
  body: string;
  time?: string;
  action: SceneAction;
};

export type CalendarScene = SceneBase & {
  ui: "calendar";
  monthLabel: string;
  weekday: string;
  day: string;
  events: {
    time: string;
    title: string;
    place?: string;
    highlight?: boolean;
  }[];
  action: SceneAction;
};

export type MapScene = SceneBase & {
  ui: "map";
  destination: string;
  eta: string;
  distance: string;
  instruction: string;
  action: SceneAction;
};

export type MenuScene = SceneBase & {
  ui: "menu";
  venue: string;
  kind: "coffee" | "restaurant";
  /** Each item is a purchase decision */
  items: (SceneAction & {
    name: string;
    detail?: string;
    price: string;
    languageIds?: string[];
  })[];
};

export type BoardingPassScene = SceneBase & {
  ui: "boarding-pass";
  airline: string;
  from: string;
  to: string;
  flight: string;
  gate: string;
  seat: string;
  status: string;
  statusNote?: string;
  action: SceneAction;
};

export type HotelScene = SceneBase & {
  ui: "hotel";
  name: string;
  nights: string;
  price: string;
  note?: string;
  action: SceneAction;
};

export type ReceiptScene = SceneBase & {
  ui: "receipt";
  merchant: string;
  items: { name: string; price: string }[];
  total: string;
  action: SceneAction;
};

export type NotesScene = SceneBase & {
  ui: "notes";
  title: string;
  lines: string[];
  action: SceneAction;
};

export type TodoScene = SceneBase & {
  ui: "todo";
  title: string;
  prompt?: string;
  /** Tap an item to choose it — priority decision */
  items: (SceneAction & {
    text: string;
    languageIds?: string[];
  })[];
};

export type CallScene = SceneBase & {
  ui: "call";
  name: string;
  status: string;
  action: SceneAction;
};

export type SocialScene = SceneBase & {
  ui: "social";
  author: string;
  handle: string;
  time: string;
  body: string;
  likes: string;
  action: SceneAction;
};

export type FigmaScene = SceneBase & {
  ui: "figma";
  fileName: string;
  comments: {
    author: string;
    text: string;
    languageIds?: string[];
    next?: string;
    flag?: string;
    effects?: ActionEffect[];
  }[];
  action?: SceneAction;
};

export type DocumentScene = SceneBase & {
  ui: "document";
  title: string;
  meta: string;
  paragraphs: string[];
  action: SceneAction;
};

export type QrTicketScene = SceneBase & {
  ui: "qr";
  event: string;
  detail: string;
  code: string;
  action: SceneAction;
};

export type FormScene = SceneBase & {
  ui: "form";
  title: string;
  fields: { label: string; value: string; languageIds?: string[] }[];
  action: SceneAction;
};

export type PollScene = SceneBase & {
  ui: "poll";
  question: string;
  options: SceneAction[];
};

export type ChoiceScene = SceneBase & {
  ui: "choice";
  prompt: string;
  options: SceneAction[];
};

export type DialogueScene = SceneBase & {
  ui: "dialogue";
  speaker: string;
  role?: string;
  text: string;
  action: SceneAction;
};

export type EndingScene = SceneBase & {
  ui: "ending";
  title: string;
  text: string;
};

/** Category A — find the right line / code / name */
export type FindScene = SceneBase & {
  ui: "find";
  prompt: string;
  /** Short verb chip: Find / Scan / Locate */
  verb?: string;
  items: {
    id: string;
    primary: string;
    secondary?: string;
    tertiary?: string;
    correct?: boolean;
    languageIds?: string[];
  }[];
  onCorrect: SceneAction;
  onWrong: SceneAction;
};

/** Category D — tap the mistake / difference */
export type SpotScene = SceneBase & {
  ui: "spot";
  prompt: string;
  verb?: string;
  documentTitle: string;
  lines: {
    id: string;
    text: string;
    mistake?: boolean;
    languageIds?: string[];
  }[];
  onCorrect: SceneAction;
  onWrong: SceneAction;
};

/** Category E — reorder then confirm */
export type ArrangeScene = SceneBase & {
  ui: "arrange";
  prompt: string;
  verb?: string;
  items: { id: string; text: string; languageIds?: string[] }[];
  correctOrder: string[];
  onCorrect: SceneAction;
  onWrong: SceneAction;
};

/** Category C — play then choose what you heard / what to do */
export type ListenScene = SceneBase & {
  ui: "listen";
  source: string;
  verb?: string;
  /** Spoken line revealed after play */
  heard: string;
  languageIds?: string[];
  options: SceneAction[];
};

/** Category F — flash then recall */
export type MemoryScene = SceneBase & {
  ui: "memory";
  prompt: string;
  verb?: string;
  revealLabel: string;
  revealValue: string;
  options: SceneAction[];
};

/** Looking back — not "Mission Complete" */
export type ReflectScene = SceneBase & {
  ui: "reflect";
  lookingBack: string;
  quote: string;
  altOutcome: string;
  expressionId?: string;
  expressionLine?: string;
};

export type StatusBoardScene = SceneBase & {
  ui: "status-board";
  title: string;
  rows: {
    code: string;
    dest: string;
    time: string;
    gate: string;
    status: string;
    highlight?: boolean;
  }[];
  action: SceneAction;
};

export type Scene =
  | LockScreenScene
  | NotificationScene
  | ChatScene
  | EmailScene
  | CalendarScene
  | MapScene
  | MenuScene
  | BoardingPassScene
  | HotelScene
  | ReceiptScene
  | NotesScene
  | TodoScene
  | CallScene
  | SocialScene
  | FigmaScene
  | DocumentScene
  | QrTicketScene
  | FormScene
  | PollScene
  | ChoiceScene
  | DialogueScene
  | EndingScene
  | StatusBoardScene
  | FindScene
  | SpotScene
  | ArrangeScene
  | ListenScene
  | MemoryScene
  | ReflectScene;

export type SceneHandlers = {
  language: LanguagePoint[];
  onLanguage: (point: LanguagePoint) => void;
  onAdvance: (action: SceneAction | string) => void;
  onFinish: () => void;
  flags?: string[];
  /** Filter choices by current mission state */
  filterActions?: <T extends SceneAction>(actions: T[]) => T[];
};
