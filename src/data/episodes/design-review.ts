import { pickLanguage } from "@/data/language-bank";
import type { MissionSpec } from "@/lib/mission";
import type { Scene } from "@/lib/scenes";
import type { Episode } from "@/lib/types";

const ids = [
  "constructive",
  "trade-off",
  "iterate",
  "rationale",
  "prioritise",
  "take-a-step-back",
  "im-with-you-on-that",
  "see-that-coming",
  "youve-got-a-point",
  "shouldve-seen-that-coming",
  "not-only-but-also",
  "drawback",
  "substantial",
  "reluctant",
  "given-that",
  "fair-enough",
  "raise-a-concern",
] as const;

const mission: MissionSpec = {
  goal: "Leave the review with a clear next step",
  location: "Office · Floor 3",
  progression: {
    branch: "career",
    cityId: "london",
    locationId: "office",
    situation: "Handle a difficult design review",
    difficulty: "High stakes",
    atlasNodeId: "career-speak-up",
    visual: { symbol: "03", accent: "#b75d4c", backdrop: "studio" },
  },
  resources: [
    { id: "time", label: "Meeting left", value: 18, unit: "min", hud: true },
    { id: "credibility", label: "Room trust", value: 70, unit: "%", hud: true },
  ],
  blueprint: {
    hook: "hook",
    miniGames: ["find-room", "arrange-agenda", "spot-flow"],
    decisions: ["slack", "priority", "close"],
    consequence: "end-own",
    reflection: "end-own",
  },
  drama: {
    emotion: "embarrassment",
    curiosity: "Why is Jordan suddenly so polite — and so sharp?",
    tension: ["time", "credibility", "pressure"],
  },
  checkpoints: ["find-room", "slack", "close"],
  moments: [
    {
      id: "found-room",
      title: "You found Room 3",
      detail: "The map lied once. You didn’t.",
      languageIds: ["rationale"],
      unlockFlag: "found-room",
    },
    {
      id: "agenda-set",
      title: "You ordered the room",
      detail: "Priorities on the table before ego.",
      languageIds: ["prioritise"],
      unlockFlag: "arranged",
    },
    {
      id: "own-it",
      title: "You owned the miss",
      detail: "I should've seen that coming — and meant it.",
      languageIds: ["shouldve-seen-that-coming"],
      unlockFlag: "own",
    },
  ],
  hidden: {
    id: "constructive-close",
    revealTitle: "Hidden: Constructive close",
    revealBody: "You reframed and left with partnership.",
    requiresFlags: ["reset", "collab"],
    forbidsFlags: ["solo"],
  },
  traits: {
    present: "Walks into the fire",
    open: "Concedes the point",
    reset: "Reframes under pressure",
    own: "Owns the miss",
    collab: "Invites partnership",
    solo: "Decides alone",
  },
};

const scenes: Record<string, Scene> = {
  hook: {
    id: "hook",
    ui: "notification",
    app: "Calendar",
    title: "Design review · now",
    body: "Maya & Jordan are already in Room 3.",
    time: "now",
    next: "find-room",
  },

  "find-room": {
    id: "find-room",
    ui: "find",
    verb: "Find",
    prompt: "Find Room 3 on the floor directory.",
    items: [
      { id: "1", primary: "Room 1", secondary: "Interview" },
      { id: "2", primary: "Room 2", secondary: "Quiet pods" },
      { id: "3", primary: "Room 3", secondary: "Design review", correct: true },
      { id: "4", primary: "Room 5", secondary: "All hands overflow" },
    ],
    onCorrect: {
      label: "Found",
      next: "arrange-agenda",
      flag: "found-room",
      effects: [
        { resource: { id: "time", delta: -2 } },
        { moment: "found-room" },
      ],
    },
    onWrong: {
      label: "Miss",
      next: "find-room",
      effects: [
        { resource: { id: "time", delta: -2 } },
        { resource: { id: "credibility", delta: -4 } },
      ],
    },
  },

  "arrange-agenda": {
    id: "arrange-agenda",
    ui: "arrange",
    verb: "Arrange",
    prompt: "Order the review. Most urgent first.",
    languageIds: ["prioritise"],
    items: [
      { id: "copy", text: "Polish button copy" },
      { id: "value", text: "Value moment before permissions" },
      { id: "data", text: "Data path rationale" },
      { id: "snack", text: "Who brought snacks" },
    ],
    correctOrder: ["value", "data", "copy", "snack"],
    onCorrect: {
      label: "Locked",
      next: "spot-flow",
      flag: "arranged",
      effects: [
        { resource: { id: "credibility", delta: 8 } },
        { moment: "agenda-set" },
      ],
    },
    onWrong: {
      label: "Off",
      next: "spot-flow",
      effects: [
        { resource: { id: "time", delta: -3 } },
        { resource: { id: "credibility", delta: -6 } },
      ],
    },
  },

  "spot-flow": {
    id: "spot-flow",
    ui: "spot",
    verb: "Spot",
    prompt: "Onboarding flow. Tap the trade-off that hurts.",
    documentTitle: "Flow · v3",
    languageIds: ["trade-off"],
    lines: [
      { id: "1", text: "1. Welcome" },
      { id: "2", text: "2. Ask all permissions before any value", mistake: true },
      { id: "3", text: "3. Show first win" },
      { id: "4", text: "4. Invite a teammate" },
    ],
    onCorrect: {
      label: "Spotted",
      next: "slack",
      flag: "spotted-flow",
      effects: [{ resource: { id: "credibility", delta: 5 } }],
    },
    onWrong: {
      label: "Miss",
      next: "slack",
      effects: [{ resource: { id: "credibility", delta: -5 } }],
    },
  },

  slack: {
    id: "slack",
    ui: "chat",
    app: "slack",
    title: "#design-crit",
    messages: [
      {
        id: "s1",
        from: "them",
        text: "Jordan: What's the rationale behind permissions before value?",
        languageIds: ["rationale"],
      },
    ],
    replies: [
      {
        label: "You've got a point.",
        next: "priority",
        flag: "open",
        effects: [{ resource: { id: "credibility", delta: 5 } }],
      },
      {
        label: "Let's take a step back.",
        next: "priority",
        flag: "reset",
        effects: [{ resource: { id: "credibility", delta: 8 } }],
      },
      {
        label: "The data path needs that step.",
        next: "priority",
        flag: "defend",
        effects: [{ resource: { id: "credibility", delta: -6 } }],
      },
    ],
  },

  priority: {
    id: "priority",
    ui: "figma",
    fileName: "Onboarding · v3",
    comments: [
      {
        author: "You · pick",
        text: "Prioritise value — permissions later.",
        next: "close",
        flag: "value-first",
        effects: [{ resource: { id: "time", delta: -4 } }],
      },
      {
        author: "You · pick",
        text: "Keep permissions — polish copy.",
        next: "close",
        flag: "data-first",
        effects: [{ resource: { id: "time", delta: -4 } }],
      },
      {
        author: "You · pick",
        text: "Stop. Pair to iterate.",
        next: "close",
        flag: "pair",
        effects: [{ resource: { id: "credibility", delta: 6 } }],
      },
    ],
  },

  close: {
    id: "close",
    ui: "choice",
    prompt: "How do you close?",
    languageIds: ["shouldve-seen-that-coming", "im-with-you-on-that"],
    options: [
      {
        label: "I should've seen that coming",
        next: "end-own",
        flag: "own",
        effects: [
          { resource: { id: "credibility", delta: 10 } },
          { moment: "own-it" },
        ],
      },
      {
        label: "I'm with you · iterate at 10am",
        next: "end-collab",
        flag: "collab",
        effects: [{ resource: { id: "credibility", delta: 12 } }],
      },
      {
        label: "I'll decide solo tonight",
        next: "end-solo",
        flag: "solo",
        effects: [{ resource: { id: "credibility", delta: -5 } }],
      },
    ],
  },

  "end-own": {
    id: "end-own",
    ui: "reflect",
    lookingBack: "The room softened. Ego left early. Two options tomorrow.",
    quote: "I should've seen that coming.",
    expressionId: "shouldve-seen-that-coming",
    expressionLine: "I should've seen that coming",
    altOutcome: "Walking out to decide alone would have cooled the room differently.",
  },
  "end-collab": {
    id: "end-collab",
    ui: "reflect",
    lookingBack: "Not only critique — also a plan. 10am pairing.",
    quote: "I'm with you on that.",
    expressionId: "im-with-you-on-that",
    expressionLine: "I'm with you on that",
    altOutcome: "Owning the miss out loud might have earned even more trust.",
  },
  "end-solo": {
    id: "end-solo",
    ui: "reflect",
    lookingBack: "Fair enough. Quiet night. The room waits for what you bring back.",
    quote: "Fair enough.",
    expressionId: "fair-enough",
    expressionLine: "Fair enough",
    altOutcome: "Inviting a pairing could have shared the weight.",
  },
};

export const designReview: Episode = {
  slug: "design-review",
  title: "Survive the design review",
  teaser: "Find the room. Arrange the agenda. Leave with a next step.",
  durationMinutes: 5,
  setting: "Office · Tuesday",
  language: pickLanguage([...ids]),
  growth: {
    objective: "Receive hard feedback and pick a constructive next move.",
    vocabularyIds: [
      "constructive",
      "trade-off",
      "iterate",
      "rationale",
      "prioritise",
    ],
    collocationIds: [
      "take-a-step-back",
      "im-with-you-on-that",
      "see-that-coming",
    ],
    expressionIds: ["youve-got-a-point", "shouldve-seen-that-coming"],
    grammarId: "not-only-but-also",
    recycleIds: [
      "drawback",
      "substantial",
      "reluctant",
      "given-that",
      "fair-enough",
      "raise-a-concern",
    ],
  },
  mission,
  startSceneId: "hook",
  scenes,
};
