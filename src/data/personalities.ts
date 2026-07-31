import type { PersonalityId } from "@/lib/types";

export type PersonalityDef = {
  id: PersonalityId;
  name: string;
  description: string;
  symbol: string;
};

export const personalities: PersonalityDef[] = [
  { id: "curious-explorer", name: "Curious Explorer", description: "You look closer, ask another question, and notice what others pass by.", symbol: "◇" },
  { id: "thoughtful-communicator", name: "Thoughtful Communicator", description: "You make space for clarity, honesty, and the person on the other side.", symbol: "“”" },
  { id: "reliable-colleague", name: "Reliable Colleague", description: "You close loops, own your part, and help the room move forward.", symbol: "✓" },
  { id: "calm-under-pressure", name: "Calm Under Pressure", description: "Noise does not decide for you. You keep enough space to choose.", symbol: "○" },
  { id: "brave-traveler", name: "Brave Traveler", description: "You move through uncertainty and still make the unfamiliar yours.", symbol: "↗" },
];

export const flagPersonality: Record<string, PersonalityId> = {
  found: "curious-explorer",
  spotted: "curious-explorer",
  skeptical: "curious-explorer",
  direct: "curious-explorer",
  open: "curious-explorer",
  clarify: "curious-explorer",
  "listen-first": "thoughtful-communicator",
  listened: "thoughtful-communicator",
  honest: "thoughtful-communicator",
  clear: "thoughtful-communicator",
  polite: "thoughtful-communicator",
  apology: "thoughtful-communicator",
  collab: "thoughtful-communicator",
  pair: "thoughtful-communicator",
  own: "reliable-colleague",
  punctual: "reliable-colleague",
  commit: "reliable-colleague",
  "next-step": "reliable-colleague",
  "value-first": "reliable-colleague",
  "data-first": "reliable-colleague",
  succeeded: "reliable-colleague",
  steady: "calm-under-pressure",
  calm: "calm-under-pressure",
  composed: "calm-under-pressure",
  focused: "calm-under-pressure",
  pause: "calm-under-pressure",
  arranged: "calm-under-pressure",
  adapt: "calm-under-pressure",
  rush: "brave-traveler",
  gamble: "brave-traveler",
  social: "brave-traveler",
  "made-it": "brave-traveler",
  "spend-speed": "brave-traveler",
  engage: "brave-traveler",
};

export function getPersonality(id: PersonalityId) {
  return personalities.find((personality) => personality.id === id)!;
}
