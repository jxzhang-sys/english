import { dailySeed } from "@/lib/mission-generator";

export type LiveKind =
  | "message"
  | "call"
  | "calendar"
  | "flight"
  | "coffee"
  | "slack"
  | "email"
  | "maps"
  | "weather";

export type LiveEventTemplate = {
  kind: LiveKind;
  title: string;
  body: string;
  from?: string;
  cta: string;
  /** Seed salt — assembled into /episodes/gen-{daily}-{salt} */
  seedSalt: string;
  urgency: "low" | "medium" | "high";
  ttl: number;
  delay: number;
  bubble: string;
  accent: string;
};

/**
 * Living World bubbles open GENERATED missions from libraries.
 * Seeds change daily so the world reshuffles without hand-authored plots.
 */
export const liveEventPool: LiveEventTemplate[] = [
  {
    kind: "weather",
    bubble: "Rain?",
    title: "Sky changed its mind",
    body: "A generated morning is waiting — rain, routes, and a person.",
    cta: "Open mission",
    seedSalt: "rain",
    urgency: "high",
    ttl: 45,
    delay: 400,
    accent: "#6a8aa8",
  },
  {
    kind: "maps",
    bubble: "Walk",
    title: "You’re on the move",
    body: "Location + objective + a complication — assembled for you.",
    cta: "Open mission",
    seedSalt: "walk",
    urgency: "high",
    ttl: 28,
    delay: 900,
    accent: "#2f6f5e",
  },
  {
    kind: "message",
    bubble: "Ping",
    title: "Someone needs a reply",
    body: "Characters and objectives combine into a live thread.",
    cta: "Open mission",
    seedSalt: "ping",
    urgency: "high",
    ttl: 28,
    delay: 500,
    accent: "#3a5648",
  },
  {
    kind: "call",
    bubble: "Ring",
    title: "An interruption just arrived",
    body: "Receptionists, managers, strangers — rolled from the cast library.",
    cta: "Open mission",
    seedSalt: "call",
    urgency: "high",
    ttl: 22,
    delay: 1600,
    accent: "#2ecc71",
  },
  {
    kind: "calendar",
    bubble: "Now",
    title: "A meeting wants you",
    body: "Office / coworking / library — wherever the generator landed.",
    cta: "Open mission",
    seedSalt: "meet",
    urgency: "high",
    ttl: 32,
    delay: 1200,
    accent: "#c45c4a",
  },
  {
    kind: "slack",
    bubble: "@you",
    title: "Work chat heated up",
    body: "Feedback, rationale, next steps — theme-picked vocabulary.",
    cta: "Open mission",
    seedSalt: "slack",
    urgency: "medium",
    ttl: 34,
    delay: 2000,
    accent: "#4a3f6b",
  },
  {
    kind: "flight",
    bubble: "Gate",
    title: "Travel plotline unlocked",
    body: "Airport or station. Delay optional. Decisions required.",
    cta: "Open mission",
    seedSalt: "gate",
    urgency: "high",
    ttl: 26,
    delay: 1800,
    accent: "#3d5f8a",
  },
  {
    kind: "coffee",
    bubble: "Hot",
    title: "Café chaos available",
    body: "Orders, queues, card machines — service theme loaded.",
    cta: "Open mission",
    seedSalt: "cafe",
    urgency: "medium",
    ttl: 30,
    delay: 2400,
    accent: "#a67c52",
  },
  {
    kind: "email",
    bubble: "Mail",
    title: "Inbox has a plot",
    body: "Booking, deposit, or misunderstanding — assembled live.",
    cta: "Open mission",
    seedSalt: "mail",
    urgency: "low",
    ttl: 40,
    delay: 3200,
    accent: "#5c7a6e",
  },
  {
    kind: "message",
    bubble: "Hey",
    title: "A stranger (or friend) texted",
    body: "Meet someone. Or don’t. The libraries decide the rest.",
    cta: "Open mission",
    seedSalt: "hey",
    urgency: "medium",
    ttl: 24,
    delay: 2800,
    accent: "#3a5648",
  },
];

const layouts = [
  { x: 8, y: 18, s: 1 },
  { x: 58, y: 12, s: 0.92 },
  { x: 22, y: 38, s: 1.05 },
  { x: 62, y: 42, s: 0.88 },
  { x: 10, y: 58, s: 0.95 },
  { x: 55, y: 62, s: 1.08 },
  { x: 35, y: 28, s: 0.9 },
];

export function seedLivingWorld(now = new Date()) {
  const hour = now.getHours();
  const seed = hour * 17 + now.getDate() * 3 + now.getMinutes();

  const shuffled = [...liveEventPool].sort((a, b) => {
    const ha = (a.bubble.length * 7 + seed) % 97;
    const hb = (b.bubble.length * 11 + seed) % 97;
    return ha - hb;
  });

  const prefer =
    hour < 11
      ? ["weather", "maps", "message", "coffee"]
      : hour < 17
        ? ["calendar", "slack", "call", "email"]
        : ["flight", "message", "weather", "maps"];

  const prioritized = [
    ...shuffled.filter((e) => prefer.includes(e.kind)),
    ...shuffled.filter((e) => !prefer.includes(e.kind)),
  ];

  return prioritized.slice(0, 6).map((event, index) => {
    const layout = layouts[(index + seed) % layouts.length];
    const missionSeed = `${dailySeed(now, index)}-${event.seedSalt}`;
    return {
      ...event,
      id: `${event.kind}-${seed}-${index}`,
      href: `/episodes/gen-${missionSeed}`,
      delay: 200 + index * 650 + (seed % 4) * 80,
      ttl: Math.max(18, event.ttl - (seed % 6)),
      x: layout.x + ((seed + index * 3) % 5),
      y: layout.y + ((seed + index * 5) % 4),
      s: layout.s,
      drift: 8 + ((seed + index) % 7),
    };
  });
}

export function livingQuips(now = new Date()) {
  const hour = now.getHours();
  if (hour < 11) {
    return [
      "Missions are assembling…",
      "Same libraries. New combinations.",
      "Tap a bubble — get a whole scene.",
    ];
  }
  if (hour < 17) {
    return [
      "Generated plotlines incoming.",
      "Characters × places × problems.",
      "No two mornings are identical.",
    ];
  }
  return [
    "Evening remix hour.",
    "Libraries reshuffle after dark.",
    "One tap. One unique mission.",
  ];
}
