import { pickLanguage } from "@/data/language-bank";
import type { MissionSpec } from "@/lib/mission";
import type { Scene } from "@/lib/scenes";
import type { Episode } from "@/lib/types";

const ids = [
  "prolonged",
  "inconvenience",
  "compensate",
  "unforeseen",
  "courtesy",
  "out-of-our-hands",
  "keep-you-posted",
  "hang-in-there",
  "it-slipped-my-mind",
  "i-owe-you-one",
  "given-that",
  "drawback",
  "reluctant",
  "reassure",
  "fair-enough",
  "keep-that-in-mind",
] as const;

/**
 * LEGO assembly — Catch your flight
 *
 * Hook: notification
 * Mini-games: find gate · spot gate change · listen announcement · memory booking
 * Decisions: prioritize · reply · spend/standby
 * Consequence: branch endings
 * Reflection: looking back
 */
const mission: MissionSpec = {
  goal: "Get to Amsterdam today",
  location: "Heathrow · Terminal 5",
  progression: {
    branch: "travel",
    cityId: "london",
    locationId: "airport",
    situation: "Catch a flight through a delay",
    difficulty: "High stakes",
    atlasNodeId: "travel-departure",
    visual: { symbol: "BA147", accent: "#496b91", backdrop: "departure-board" },
  },
  resources: [
    { id: "time", label: "Boarding", value: 28, unit: "min", hud: true },
    { id: "money", label: "Cash", value: 45, unit: "£", hud: true },
    { id: "battery", label: "Battery", value: 18, unit: "%", hud: true },
  ],
  blueprint: {
    hook: "hook",
    miniGames: ["find-gate", "spot-gate", "listen-gate", "memory-pnr"],
    decisions: ["priority", "reply-work", "standby"],
    consequence: "consequence-keep",
    reflection: "reflect",
  },
  drama: {
    emotion: "nervousness",
    curiosity: "Why did the gate move — and is KL1008 actually open?",
    tension: ["time", "money", "battery", "risk"],
  },
  checkpoints: ["find-gate", "priority", "standby"],
  moments: [
    {
      id: "found-flight",
      title: "You found BA147",
      detail: "On a noisy board, your eyes locked the right line.",
      languageIds: ["prolonged"],
      unlockFlag: "found-gate",
    },
    {
      id: "gate-change",
      title: "Gate change spotted",
      detail: "B12 was wrong. B17 was real.",
      languageIds: ["unforeseen"],
      unlockFlag: "spotted",
    },
    {
      id: "heard-it",
      title: "You caught the announcement",
      detail: "Out of our hands — weather. Still your move.",
      languageIds: ["out-of-our-hands"],
      unlockFlag: "listened",
    },
    {
      id: "work-update",
      title: "Dinner got an answer",
      detail: "Maya needed clarity. You chose how much to give.",
      languageIds: ["given-that", "keep-you-posted"],
      unlockFlag: "clear",
    },
  ],
  hidden: {
    id: "grace-under-delay",
    revealTitle: "Hidden: Grace under delay",
    revealBody: "Calm, clear, and you kept your seat — no chaos chase.",
    requiresFlags: ["calm", "clear", "steady"],
    forbidsFlags: ["vent", "gamble"],
  },
  traits: {
    "found-gate": "Reads the board",
    calm: "Steady in the storm",
    vent: "Lets it out first",
    social: "Open to strangers",
    gamble: "Chases the earlier door",
    steady: "Protects what’s already theirs",
    clear: "Says the hard thing cleanly",
    "made-it": "Made the earlier flight",
    missed: "Missed boarding",
  },
};

const scenes: Record<string, Scene> = {
  /* ── HOOK ── */
  hook: {
    id: "hook",
    ui: "notification",
    app: "British Air",
    title: "BA147 · DELAYED",
    body: "Unforeseen weather. Check departures.",
    time: "now",
    languageIds: ["unforeseen"],
    next: "find-gate",
  },

  /* ── MINI GAME 1: Find ── */
  "find-gate": {
    id: "find-gate",
    ui: "find",
    verb: "Find",
    prompt: "Find BA147 to Amsterdam.",
    languageIds: ["prolonged"],
    items: [
      {
        id: "a",
        primary: "BA092",
        secondary: "JFK · Gate A3",
        tertiary: "Boarding",
      },
      {
        id: "b",
        primary: "BA147",
        secondary: "AMS · Gate B17",
        tertiary: "DELAY +90",
        correct: true,
        languageIds: ["prolonged"],
      },
      {
        id: "c",
        primary: "KL1008",
        secondary: "AMS · Gate B9",
        tertiary: "On time",
      },
      {
        id: "d",
        primary: "BA204",
        secondary: "CDG · Gate C2",
        tertiary: "Gate change",
      },
    ],
    onCorrect: {
      label: "Found",
      next: "spot-gate",
      flag: "found-gate",
      effects: [
        { resource: { id: "time", delta: -2 } },
        { moment: "found-flight" },
      ],
    },
    onWrong: {
      label: "Miss",
      next: "find-gate",
      effects: [
        { resource: { id: "time", delta: -3 } },
        { resource: { id: "battery", delta: -1 } },
      ],
    },
  },

  /* ── MINI GAME 2: Spot ── */
  "spot-gate": {
    id: "spot-gate",
    ui: "spot",
    verb: "Spot",
    prompt: "Your pass is outdated. Tap the wrong detail.",
    documentTitle: "Boarding pass · BA147",
    languageIds: ["unforeseen"],
    lines: [
      { id: "1", text: "Passenger · YOU" },
      { id: "2", text: "Flight BA147 · LHR → AMS" },
      { id: "3", text: "Gate B12 · Seat 14A", mistake: true },
      { id: "4", text: "Status · DELAYED +90" },
    ],
    onCorrect: {
      label: "Spotted",
      next: "listen-gate",
      flag: "spotted",
      effects: [
        { resource: { id: "time", delta: -2 } },
        { moment: "gate-change" },
      ],
    },
    onWrong: {
      label: "Miss",
      next: "spot-gate",
      effects: [{ resource: { id: "time", delta: -2 } }],
    },
  },

  /* ── MINI GAME 3: Listen ── */
  "listen-gate": {
    id: "listen-gate",
    ui: "listen",
    verb: "Listen",
    source: "Terminal 5 · PA",
    heard:
      "British Air 147 to Amsterdam — prolonged delay. Gate is now B17. Out of our hands.",
    languageIds: ["prolonged", "out-of-our-hands"],
    options: [
      {
        label: "Got it · B17",
        next: "memory-pnr",
        flag: "listened",
        effects: [
          { resource: { id: "time", delta: -1 } },
          { moment: "heard-it" },
        ],
      },
      {
        label: "Wait — did they say B9?",
        next: "memory-pnr",
        flag: "misheard",
        effects: [{ resource: { id: "time", delta: -3 } }],
      },
    ],
  },

  /* ── MINI GAME 4: Memory ── */
  "memory-pnr": {
    id: "memory-pnr",
    ui: "memory",
    verb: "Recall",
    prompt: "Desk will ask. Remember your booking code.",
    revealLabel: "PNR",
    revealValue: "H4K9M2",
    options: [
      {
        label: "H4K9M2",
        next: "priority",
        flag: "remembered",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
      {
        label: "H4K2M9",
        next: "priority",
        flag: "forgot-pnr",
        effects: [
          { resource: { id: "time", delta: -4 } },
          { resource: { id: "battery", delta: -2 } },
        ],
      },
      {
        label: "Check the email again",
        next: "priority",
        flag: "forgot-pnr",
        needs: { resource: "battery", min: 5 },
        effects: [
          { resource: { id: "battery", delta: -5 } },
          { resource: { id: "time", delta: -3 } },
        ],
      },
    ],
  },

  /* ── DECISION 1: Prioritize ── */
  priority: {
    id: "priority",
    ui: "todo",
    title: "28 minutes left",
    prompt: "One move first.",
    items: [
      {
        text: "Service desk — ask about compensation",
        label: "Desk",
        next: "path-merge",
        flag: "assertive",
        effects: [
          { resource: { id: "time", delta: -10 } },
          { resource: { id: "money", delta: 20 } },
        ],
      },
      {
        text: "Café — hot drink + charger",
        label: "Café",
        next: "coffee",
        flag: "calm",
        effects: [{ resource: { id: "time", delta: -5 } }],
      },
      {
        text: "Stay put — watch the board",
        label: "Stay",
        next: "path-merge",
        flag: "calm",
        effects: [
          { resource: { id: "time", delta: -3 } },
          { resource: { id: "battery", delta: 2 } },
        ],
      },
      {
        text: "Vent in Notes — then deal",
        label: "Vent",
        next: "path-merge",
        flag: "vent",
        effects: [
          { resource: { id: "time", delta: -4 } },
          { resource: { id: "battery", delta: -3 } },
        ],
      },
    ],
  },

  coffee: {
    id: "coffee",
    ui: "menu",
    venue: "Pret · Gate B",
    kind: "coffee",
    items: [
      {
        name: "Flat white",
        detail: "Hot. Fast.",
        price: "£3.80",
        label: "Flat white",
        next: "path-merge",
        needs: { resource: "money", min: 4 },
        effects: [
          { resource: { id: "money", delta: -4 } },
          { resource: { id: "battery", delta: 4 } },
          { resource: { id: "time", delta: -3 } },
        ],
      },
      {
        name: "Charger rental",
        detail: "Ugly but useful",
        price: "£6",
        label: "Charger",
        next: "path-merge",
        needs: { resource: "money", min: 6 },
        effects: [
          { resource: { id: "money", delta: -6 } },
          { resource: { id: "battery", delta: 12 } },
          { resource: { id: "time", delta: -4 } },
        ],
      },
      {
        name: "Walk away",
        price: "£0",
        label: "Skip",
        next: "path-merge",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
    ],
  },

  /* ── DECISION 2: Reply ── */
  "path-merge": {
    id: "path-merge",
    ui: "chat",
    app: "imessage",
    title: "Alex · 14C",
    messages: [
      {
        id: "a1",
        from: "them",
        text: "Coffee as a courtesy — want anything?",
        languageIds: ["courtesy"],
      },
    ],
    replies: [
      {
        label: "Flat white — I owe you one.",
        next: "reply-work",
        flag: "social",
        effects: [{ moment: "coffee-with-stranger" }],
      },
      {
        label: "I'm good · hang in there",
        next: "reply-work",
        flag: "solo",
      },
      {
        label: "It slipped my mind to eat — yes",
        next: "reply-work",
        flag: "honest",
      },
    ],
  },

  "reply-work": {
    id: "reply-work",
    ui: "choice",
    prompt: "Maya: dinner tonight — still on?",
    languageIds: ["given-that", "keep-you-posted"],
    options: [
      {
        label: "Given that it's weather — I may miss it",
        next: "standby",
        flag: "clear",
        effects: [
          { resource: { id: "battery", delta: -3 } },
          { moment: "work-update" },
        ],
      },
      {
        label: "Maybe · I'll keep you posted",
        next: "standby",
        flag: "vague",
        effects: [{ resource: { id: "battery", delta: -2 } }],
      },
      {
        label: "Cancel now",
        next: "standby",
        flag: "cancel",
        effects: [{ resource: { id: "battery", delta: -2 } }],
      },
    ],
  },

  /* ── DECISION 3: Standby ── */
  standby: {
    id: "standby",
    ui: "poll",
    question: "Standby on earlier KL1008?",
    options: [
      {
        label: "Risk it · chase B9",
        next: "consequence-chase",
        flag: "gamble",
        needs: { resource: "time", min: 12 },
        effects: [
          { resource: { id: "time", delta: -12 } },
          { resource: { id: "battery", delta: -5 } },
        ],
      },
      {
        label: "Keep 14A",
        next: "consequence-keep",
        flag: "steady",
        effects: [{ resource: { id: "time", delta: -2 } }],
      },
    ],
  },

  "consequence-chase": {
    id: "consequence-chase",
    ui: "map",
    destination: "Gate B9",
    eta: "sprint",
    distance: "Terminal 5",
    instruction: "Boarding light is blinking.",
    action: {
      label: "Arrive",
      next: "chase-result",
      effects: [{ resource: { id: "time", delta: -3 } }],
    },
  },

  "chase-result": {
    id: "chase-result",
    ui: "choice",
    prompt: "Gate B9.",
    options: [
      {
        label: "You’re on · wheels up early",
        next: "reflect",
        flag: "made-it",
        needs: { resource: "time", min: 4 },
      },
      {
        label: "Closed · voucher only",
        next: "reflect",
        flag: "missed",
        needsMax: { resource: "time", max: 3 },
      },
    ],
  },

  "consequence-keep": {
    id: "consequence-keep",
    ui: "boarding-pass",
    airline: "British Air",
    from: "LHR",
    to: "AMS",
    flight: "BA147",
    gate: "B17",
    seat: "14A",
    status: "STILL YOURS",
    statusNote: "Hang in there. Delay stands — seat stands.",
    languageIds: ["hang-in-there"],
    action: {
      label: "Sit with it",
      next: "reflect",
      flag: "steady",
    },
  },

  /* ── REFLECTION ── */
  reflect: {
    id: "reflect",
    ui: "reflect",
    lookingBack:
      "The weather was out of your hands. How you spent the delay wasn’t.",
    quote: "Out of our hands — for now.",
    expressionId: "i-owe-you-one",
    expressionLine: "I owe you one.",
    altOutcome:
      "You could have chased KL1008 — or never left 14A. Replay and find out.",
    languageIds: ["out-of-our-hands", "i-owe-you-one"],
  },
};

export const delayedFlight: Episode = {
  slug: "delayed-flight",
  title: "Catch your flight",
  teaser: "Find the gate. Hear the truth. Spend 28 minutes.",
  durationMinutes: 6,
  setting: "Airport · Terminal 5",
  language: pickLanguage([...ids]),
  growth: {
    objective: "Move under delay — find, listen, decide, live with it.",
    vocabularyIds: [
      "prolonged",
      "inconvenience",
      "compensate",
      "unforeseen",
      "courtesy",
    ],
    collocationIds: ["out-of-our-hands", "keep-you-posted", "hang-in-there"],
    expressionIds: ["it-slipped-my-mind", "i-owe-you-one"],
    grammarId: "given-that",
    recycleIds: [
      "drawback",
      "reluctant",
      "reassure",
      "fair-enough",
      "keep-that-in-mind",
    ],
  },
  mission,
  startSceneId: "hook",
  scenes,
};
