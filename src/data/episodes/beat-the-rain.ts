import { pickLanguage } from "@/data/language-bank";
import type { MissionSpec } from "@/lib/mission";
import type { Scene } from "@/lib/scenes";
import type { Episode } from "@/lib/types";

const ids = [
  "drizzle",
  "soaked",
  "reluctant",
  "unforeseen",
  "inconvenience",
  "better-safe-than-sorry",
  "make-it-on-time",
  "hold-off",
  "keep-you-posted",
  "fair-enough",
  "in-case",
  "hang-in-there",
  "given-that",
  "it-slipped-my-mind",
] as const;

/**
 * Full micro-life mission (not a lab toy).
 * Hook → find · spot · listen · memory → decisions → consequence → reflect
 */
const mission: MissionSpec = {
  goal: "Reach Willow Court before the rain wins",
  location: "London · on the way to a viewing",
  progression: {
    branch: "daily-life",
    cityId: "london",
    locationId: "apartment",
    situation: "Beat the weather across town",
    difficulty: "Stretch",
    atlasNodeId: "daily-capable",
    visual: { symbol: "☂", accent: "#637f98", backdrop: "rain" },
  },
  resources: [
    { id: "time", label: "Until rain", value: 12, unit: "min", hud: true },
    { id: "money", label: "Cash", value: 28, unit: "£", hud: true },
    { id: "dry", label: "Dryness", value: 100, unit: "%", hud: true },
  ],
  blueprint: {
    hook: "hook",
    miniGames: ["check-radar", "find-route", "spot-advice", "listen-priya", "memory-code"],
    decisions: ["gear", "mode", "reply"],
    consequence: "consequence",
    reflection: "reflect",
  },
  drama: {
    emotion: "nervousness",
    curiosity: "Is Priya already downstairs — or was that yesterday’s message?",
    tension: ["time", "money", "dry", "trust"],
  },
  checkpoints: ["check-radar", "gear", "mode"],
  moments: [
    {
      id: "radar",
      title: "You read the radar",
      detail: "Drizzle now. Heavier band in twelve.",
      languageIds: ["drizzle"],
      unlockFlag: "read-radar",
    },
    {
      id: "route-found",
      title: "You locked the route",
      detail: "Willow Court · 8 minutes if the lights are kind.",
      languageIds: ["make-it-on-time"],
      unlockFlag: "found-route",
    },
    {
      id: "voice",
      title: "Priya’s voice note",
      detail: "She’s early. The weather isn’t.",
      languageIds: ["keep-you-posted"],
      unlockFlag: "heard-priya",
    },
    {
      id: "dry-arrival",
      title: "You arrived dry",
      detail: "Better safe than sorry paid off.",
      languageIds: ["better-safe-than-sorry"],
      unlockFlag: "arrived-dry",
    },
    {
      id: "soaked-arrival",
      title: "You arrived soaked",
      detail: "The inconvenience was personal.",
      languageIds: ["soaked", "inconvenience"],
      unlockFlag: "arrived-soaked",
    },
  ],
  hidden: {
    id: "prepared-and-honest",
    revealTitle: "Hidden: Prepared and honest",
    revealBody: "Jacket on, clear update to Priya, and you still made it on time.",
    requiresFlags: ["jacket", "clear", "arrived-dry"],
  },
  traits: {
    jacket: "Prepares for the worst",
    "no-jacket": "Travels light — and risks it",
    uber: "Spends to stay dry",
    walk: "Trusts their pace",
    hold: "Waits out the sky",
    clear: "Keeps people posted",
    vague: "Keeps options foggy",
  },
};

const scenes: Record<string, Scene> = {
  hook: {
    id: "hook",
    ui: "notification",
    app: "Weather",
    title: "Light rain in 12 min",
    body: "Drizzle starting. Heavier band moving in.",
    time: "now",
    languageIds: ["drizzle"],
    next: "check-radar",
  },

  "check-radar": {
    id: "check-radar",
    ui: "find",
    verb: "Find",
    prompt: "Find the hour when rain turns heavy.",
    languageIds: ["drizzle"],
    items: [
      { id: "1", primary: "10:00", secondary: "Cloud · 17°", tertiary: "Dry" },
      { id: "2", primary: "10:12", secondary: "Drizzle · 16°", tertiary: "Light" },
      {
        id: "3",
        primary: "10:24",
        secondary: "Heavy rain · 15°",
        tertiary: "Peak",
        correct: true,
      },
      { id: "4", primary: "10:40", secondary: "Clearing · 16°", tertiary: "Easing" },
    ],
    onCorrect: {
      label: "Found",
      next: "find-route",
      flag: "read-radar",
      effects: [
        { resource: { id: "time", delta: -1 } },
        { moment: "radar" },
      ],
    },
    onWrong: {
      label: "Miss",
      next: "check-radar",
      effects: [],
    },
  },

  "find-route": {
    id: "find-route",
    ui: "find",
    verb: "Find",
    prompt: "Find Willow Court on your recent places.",
    languageIds: ["make-it-on-time"],
    items: [
      { id: "1", primary: "Willow Café", secondary: "1.2 km · open" },
      {
        id: "2",
        primary: "Willow Court",
        secondary: "8 min walk · Gate B",
        correct: true,
      },
      { id: "3", primary: "Willoughby Rd", secondary: "14 min · bus" },
      { id: "4", primary: "Victoria Court", secondary: "22 min · tube" },
    ],
    onCorrect: {
      label: "Found",
      next: "spot-advice",
      flag: "found-route",
      effects: [
        { resource: { id: "time", delta: -1 } },
        { moment: "route-found" },
      ],
    },
    onWrong: {
      label: "Miss",
      next: "find-route",
      effects: [],
    },
  },

  "spot-advice": {
    id: "spot-advice",
    ui: "spot",
    verb: "Spot",
    prompt: "A friend texted weather advice. Tap the bad tip.",
    documentTitle: "Alex · iMessage",
    languageIds: ["hold-off", "soaked"],
    lines: [
      { id: "1", text: "Radar looks messy after :24" },
      { id: "2", text: "You’ll be fine in a T-shirt", mistake: true },
      { id: "3", text: "Uber’s ~£9 if it thickens" },
      { id: "4", text: "Or hold off ten minutes" },
    ],
    onCorrect: {
      label: "Spotted",
      next: "listen-priya",
      flag: "spotted-bad-tip",
      effects: [{ resource: { id: "time", delta: -1 } }],
    },
    onWrong: {
      label: "Miss",
      next: "listen-priya",
      effects: [{ resource: { id: "dry", delta: -5 } }],
    },
  },

  "listen-priya": {
    id: "listen-priya",
    ui: "listen",
    verb: "Listen",
    source: "Priya · voice note",
    heard:
      "Hey — I’m downstairs early. Keep me posted if the rain slows you. Hang in there.",
    languageIds: ["keep-you-posted", "hang-in-there"],
    options: [
      {
        label: "Heard · she’s early",
        next: "memory-code",
        flag: "heard-priya",
        effects: [{ moment: "voice" }],
      },
      {
        label: "Replay later · move",
        next: "memory-code",
        flag: "skipped-voice",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
    ],
  },

  "memory-code": {
    id: "memory-code",
    ui: "memory",
    verb: "Recall",
    prompt: "Building entry code — in case your battery dies.",
    languageIds: ["in-case"],
    revealLabel: "Gate code",
    revealValue: "4B#1902",
    options: [
      {
        label: "4B#1902",
        next: "gear",
        flag: "remembered-code",
      },
      {
        label: "4B#1092",
        next: "gear",
        flag: "forgot-code",
        effects: [{ resource: { id: "time", delta: -2 } }],
      },
      {
        label: "Text Priya for it later",
        next: "gear",
        flag: "forgot-code",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
    ],
  },

  gear: {
    id: "gear",
    ui: "choice",
    prompt: "Doorway. Twelve minutes of sky left. What do you take?",
    languageIds: ["better-safe-than-sorry", "in-case"],
    options: [
      {
        label: "Jacket · better safe than sorry",
        next: "mode",
        flag: "jacket",
        effects: [
          { resource: { id: "time", delta: -1 } },
          { resource: { id: "dry", delta: 0 } },
        ],
      },
      {
        label: "Leave light · no jacket",
        next: "mode",
        flag: "no-jacket",
        effects: [{ resource: { id: "dry", delta: -15 } }],
      },
      {
        label: "Hold off until drizzle eases",
        next: "mode",
        flag: "hold",
        effects: [
          { resource: { id: "time", delta: -5 } },
          { resource: { id: "dry", delta: 5 } },
        ],
      },
    ],
  },

  mode: {
    id: "mode",
    ui: "choice",
    prompt: "How do you get to Willow Court?",
    languageIds: ["make-it-on-time", "soaked"],
    options: [
      {
        label: "Walk · 8 min",
        next: "reply",
        flag: "walk",
        effects: [
          { resource: { id: "time", delta: -8 } },
          { resource: { id: "dry", delta: -25 } },
        ],
      },
      {
        label: "Uber · £9 · stay dry",
        next: "reply",
        flag: "uber",
        needs: { resource: "money", min: 9 },
        effects: [
          { resource: { id: "money", delta: -9 } },
          { resource: { id: "time", delta: -4 } },
          { resource: { id: "dry", delta: 5 } },
        ],
      },
      {
        label: "Bus · cheaper · slower",
        next: "reply",
        flag: "bus",
        needs: { resource: "money", min: 2 },
        effects: [
          { resource: { id: "money", delta: -2 } },
          { resource: { id: "time", delta: -11 } },
          { resource: { id: "dry", delta: -10 } },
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
        id: "p1",
        from: "them",
        text: "Still coming? Given that the sky looks dramatic…",
        languageIds: ["given-that"],
      },
    ],
    replies: [
      {
        label: "On my way — I’ll make it on time.",
        next: "arrive",
        flag: "clear",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
      {
        label: "Maybe delayed · I’ll keep you posted",
        next: "arrive",
        flag: "vague",
      },
      {
        label: "Rain’s an inconvenience — 5 more min",
        next: "arrive",
        flag: "clear",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
    ],
  },

  arrive: {
    id: "arrive",
    ui: "map",
    destination: "Willow Court · Gate B",
    eta: "You’re here",
    distance: "Doorway",
    instruction: "Rain on the glass. Priya inside or under the overhang.",
    languageIds: ["soaked", "make-it-on-time"],
    action: {
      label: "Push the buzzer",
      next: "consequence",
    },
  },

  consequence: {
    id: "consequence",
    ui: "choice",
    prompt: "How do you arrive?",
    languageIds: ["soaked", "better-safe-than-sorry"],
    options: [
      {
        label: "Dry · jacket earned its keep",
        next: "reflect",
        flag: "arrived-dry",
        needs: { resource: "dry", min: 70 },
        effects: [{ moment: "dry-arrival" }],
      },
      {
        label: "Soaked · but you made it",
        next: "reflect",
        flag: "arrived-soaked",
        needsMax: { resource: "dry", max: 69 },
        effects: [{ moment: "soaked-arrival" }],
      },
      {
        label: "Late · her umbrella finds you",
        next: "reflect",
        flag: "arrived-late",
        needsMax: { resource: "time", max: 0 },
      },
      {
        label: "Whatever the weather · you’re here",
        next: "reflect",
        flag: "arrived-soaked",
      },
    ],
  },

  reflect: {
    id: "reflect",
    ui: "reflect",
    lookingBack:
      "The rain was coming either way. How you crossed those twelve minutes was the story.",
    quote: "Better safe than sorry.",
    expressionId: "better-safe-than-sorry",
    expressionLine: "better safe than sorry",
    altOutcome:
      "You could have held off, Uber’d, or walked straight into the band of rain. Replay the doorway.",
    languageIds: ["better-safe-than-sorry", "drizzle"],
  },
};

export const beatTheRain: Episode = {
  slug: "beat-the-rain",
  title: "Beat the rain",
  teaser: "12 minutes. A viewing. A sky that won’t wait.",
  durationMinutes: 6,
  setting: "London · drizzle hour",
  language: pickLanguage([...ids]),
  growth: {
    objective: "Move through weather pressure without going quiet on people waiting.",
    vocabularyIds: [
      "drizzle",
      "soaked",
      "reluctant",
      "unforeseen",
      "inconvenience",
    ],
    collocationIds: ["make-it-on-time", "hold-off", "keep-you-posted"],
    expressionIds: ["better-safe-than-sorry", "fair-enough"],
    grammarId: "in-case",
    recycleIds: ["hang-in-there", "given-that", "it-slipped-my-mind"],
  },
  mission,
  startSceneId: "hook",
  scenes,
};
