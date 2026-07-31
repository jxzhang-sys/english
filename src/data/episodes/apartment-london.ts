import { pickLanguage } from "@/data/language-bank";
import type { MissionSpec } from "@/lib/mission";
import type { Scene } from "@/lib/scenes";
import type { Episode } from "@/lib/types";

const ids = [
  "drawback",
  "reassure",
  "reluctant",
  "substantial",
  "spacious",
  "sleep-on-it",
  "keep-that-in-mind",
  "raise-a-concern",
  "fair-enough",
  "im-not-buying-it",
  "while-concession",
] as const;

const mission: MissionSpec = {
  goal: "Decide on Flat 4B before someone else does",
  location: "London · Saturday viewing",
  progression: {
    branch: "living-abroad",
    cityId: "london",
    locationId: "apartment",
    situation: "Choose a place to live",
    difficulty: "High stakes",
    atlasNodeId: "abroad-first-key",
    visual: { symbol: "4B", accent: "#9a6a4f", backdrop: "brick" },
  },
  resources: [
    { id: "time", label: "Until next viewing", value: 22, unit: "min", hud: true },
    { id: "money", label: "Budget", value: 120, unit: "£", hud: true },
    { id: "trust", label: "Trust", value: 60, unit: "%", hud: true },
  ],
  blueprint: {
    hook: "hook",
    miniGames: ["find-flat", "spot-listing", "memory-deposit"],
    decisions: ["reply", "route", "door", "pressure"],
    consequence: "end-pause",
    reflection: "reflect",
  },
  drama: {
    emotion: "curiosity",
    curiosity: "Which detail is the real drawback — size, or the crack?",
    tension: ["time", "money", "trust", "pressure"],
  },
  checkpoints: ["find-flat", "route", "pressure"],
  moments: [
    {
      id: "found-flat",
      title: "You found 4B",
      detail: "Buzzers, names, one correct door.",
      languageIds: ["spacious"],
      unlockFlag: "found-flat",
    },
    {
      id: "listing-lie",
      title: "The listing slip",
      detail: "Photos said spacious. Something didn’t match.",
      languageIds: ["drawback", "spacious"],
      unlockFlag: "spotted-listing",
    },
    {
      id: "deposit-moment",
      title: "The deposit",
      detail: "Substantial money. Same-day answer.",
      languageIds: ["substantial", "sleep-on-it"],
      always: true,
    },
  ],
  hidden: {
    id: "hold-your-ground",
    revealTitle: "Hidden: Hold your ground",
    revealBody: "You probed the crack and refused a rushed yes.",
    requiresFlags: ["direct", "written"],
    forbidsFlags: ["commit"],
  },
  traits: {
    engage: "Shows up early",
    cool: "Plays the long game",
    direct: "Raises the hard point",
    pause: "Sleeps on big money",
    commit: "Locks in under pressure",
    written: "Trusts paper over charm",
  },
};

const scenes: Record<string, Scene> = {
  hook: {
    id: "hook",
    ui: "notification",
    app: "Messages",
    title: "Priya",
    body: "I'm upstairs — Flat 4B. Don't leave me hanging.",
    time: "now",
    next: "find-flat",
  },

  "find-flat": {
    id: "find-flat",
    ui: "find",
    verb: "Find",
    prompt: "Find Flat 4B on the buzzer panel.",
    items: [
      { id: "1", primary: "3A", secondary: "Chen" },
      { id: "2", primary: "4B", secondary: "Viewing · Priya", correct: true },
      { id: "3", primary: "4C", secondary: "Patel" },
      { id: "4", primary: "5B", secondary: "Ng" },
    ],
    onCorrect: {
      label: "Found",
      next: "spot-listing",
      flag: "found-flat",
      effects: [
        { resource: { id: "time", delta: -2 } },
        { moment: "found-flat" },
      ],
    },
    onWrong: {
      label: "Miss",
      next: "find-flat",
      effects: [{ resource: { id: "time", delta: -2 } }],
    },
  },

  "spot-listing": {
    id: "spot-listing",
    ui: "spot",
    verb: "Spot",
    prompt: "Listing vs reality. Tap what feels off.",
    documentTitle: "Nest Estates · Flat 4B",
    languageIds: ["spacious", "drawback"],
    lines: [
      { id: "1", text: "Bright dual-aspect living room" },
      { id: "2", text: "Described as spacious throughout", mistake: true },
      { id: "3", text: "Second-floor walk-up" },
      { id: "4", text: "Available from 1 August" },
    ],
    onCorrect: {
      label: "Spotted",
      next: "memory-deposit",
      flag: "spotted-listing",
      effects: [
        { resource: { id: "trust", delta: -10 } },
        { moment: "listing-lie" },
      ],
    },
    onWrong: {
      label: "Miss",
      next: "memory-deposit",
      effects: [{ resource: { id: "trust", delta: 5 } }],
    },
  },

  "memory-deposit": {
    id: "memory-deposit",
    ui: "memory",
    verb: "Recall",
    prompt: "She’ll ask if you remember the deposit.",
    revealLabel: "Deposit due",
    revealValue: "£2,400",
    options: [
      {
        label: "£2,400",
        next: "reply",
        flag: "remembered-deposit",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
      {
        label: "£1,800",
        next: "reply",
        flag: "forgot-deposit",
        effects: [{ resource: { id: "trust", delta: -8 } }],
      },
      {
        label: "I’ll check my notes",
        next: "reply",
        effects: [
          { resource: { id: "time", delta: -3 } },
          { resource: { id: "trust", delta: -4 } },
        ],
      },
    ],
  },

  reply: {
    id: "reply",
    ui: "chat",
    app: "imessage",
    title: "Priya",
    messages: [
      {
        id: "m1",
        from: "them",
        text: "One drawback: smaller than the photos. Still coming?",
        languageIds: ["drawback"],
      },
    ],
    replies: [
      {
        label: "On my way — 8 min.",
        next: "route",
        flag: "engage",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
      {
        label: "Running late. Keep that in mind.",
        next: "route",
        flag: "cool",
        effects: [{ resource: { id: "time", delta: -3 } }],
      },
    ],
  },

  route: {
    id: "route",
    ui: "choice",
    prompt: "Rain in 6. Flat in 8. Your route?",
    options: [
      {
        label: "Park shortcut",
        next: "door",
        flag: "rush",
        effects: [{ resource: { id: "time", delta: -8 } }],
      },
      {
        label: "Wait out the rain",
        next: "door",
        flag: "composed",
        effects: [{ resource: { id: "time", delta: -12 } }],
      },
      {
        label: "Uber · £9",
        next: "door",
        flag: "uber",
        needs: { resource: "money", min: 9 },
        effects: [
          { resource: { id: "money", delta: -9 } },
          { resource: { id: "time", delta: -5 } },
        ],
      },
    ],
  },

  door: {
    id: "door",
    ui: "choice",
    prompt: "Crack on the ceiling. She says it’s fine.",
    languageIds: ["reassure", "im-not-buying-it"],
    options: [
      {
        label: "Raise a concern",
        next: "pressure",
        flag: "direct",
        effects: [{ resource: { id: "trust", delta: -5 } }],
      },
      {
        label: "Keep looking quietly",
        next: "pressure",
        flag: "quiet",
      },
      {
        label: "I’m not buying it",
        next: "pressure",
        flag: "blunt",
        effects: [{ resource: { id: "trust", delta: -12 } }],
      },
    ],
  },

  pressure: {
    id: "pressure",
    ui: "choice",
    prompt: "Deposit is substantial. Answer today?",
    languageIds: ["substantial", "sleep-on-it"],
    options: [
      {
        label: "Sleep on it",
        next: "end-pause",
        flag: "pause",
      },
      {
        label: "Written confirmation first",
        next: "end-written",
        flag: "written",
      },
      {
        label: "Take it now",
        next: "end-commit",
        flag: "commit",
        needs: { resource: "money", min: 50 },
        effects: [{ resource: { id: "money", delta: -50 } }],
      },
    ],
  },

  "end-pause": {
    id: "end-pause",
    ui: "reflect",
    lookingBack: "You bought a night. The flat might be gone — you accepted that.",
    quote: "I’ll sleep on it.",
    expressionId: "sleep-on-it",
    expressionLine: "sleep on it",
    altOutcome: "You could have locked it in — or asked for paper first.",
  },
  "end-written": {
    id: "end-written",
    ui: "reflect",
    lookingBack: "Charm lost. Paper won. Caution stayed in the room.",
    quote: "I’m not buying it — not without proof.",
    expressionId: "im-not-buying-it",
    expressionLine: "I'm not buying it",
    altOutcome: "Saying yes today would have ended the hunt — and the doubt.",
  },
  "end-commit": {
    id: "end-commit",
    ui: "reflect",
    lookingBack: "Keys pending. Deposit gone. Speed over sleep.",
    quote: "Fair enough — let’s lock it in.",
    expressionId: "fair-enough",
    expressionLine: "Fair enough",
    altOutcome: "Sleeping on it might have cost the flat — or saved you.",
  },
};

export const apartmentLondon: Episode = {
  slug: "apartment-london",
  title: "Find an apartment",
  teaser: "Find 4B. Spot the lie. Decide under pressure.",
  durationMinutes: 5,
  setting: "London · Saturday",
  language: pickLanguage([...ids]),
  growth: {
    objective: "Hold your ground under sales pressure.",
    vocabularyIds: [
      "drawback",
      "reassure",
      "reluctant",
      "substantial",
      "spacious",
    ],
    collocationIds: ["sleep-on-it", "keep-that-in-mind", "raise-a-concern"],
    expressionIds: ["fair-enough", "im-not-buying-it"],
    grammarId: "while-concession",
    recycleIds: [],
  },
  mission,
  startSceneId: "hook",
  scenes,
};
