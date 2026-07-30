/**
 * LEGO mission design — assemble, don't invent from scratch.
 *
 * Structure every mission as:
 * Hook → 2–4 Mini Games → 2–4 Decisions → Consequence → Reflection
 *
 * Golden rule: ≥70% interaction, ≤30% reading.
 */

export type MiniGameCategory =
  | "information"
  | "decision"
  | "listening"
  | "observation"
  | "organization"
  | "memory"
  | "context";

export type MissionEmotion =
  | "joy"
  | "embarrassment"
  | "relief"
  | "excitement"
  | "regret"
  | "hope"
  | "nervousness"
  | "surprise"
  | "curiosity";

export type MissionBlueprint = {
  /** Opens the world — one interface, almost no prose */
  hook: string;
  /** Scene IDs of mini-games (find, spot, arrange, listen, memory…) */
  miniGames: string[];
  /** Scene IDs of meaningful choices */
  decisions: string[];
  /** Scene ID where the world reacts */
  consequence: string;
  /** Scene ID for "Looking back..." */
  reflection: string;
};

export type MissionDrama = {
  emotion: MissionEmotion;
  /** One mystery the player wants to resolve */
  curiosity: string;
  /** Active tension sources */
  tension: string[];
};

/** Catalog of reusable gameplay templates (for design + lab docs) */
export const miniGameLibrary: {
  id: string;
  category: MiniGameCategory;
  name: string;
  verb: string;
}[] = [
  { id: "find-booking", category: "information", name: "Find the booking number", verb: "Find" },
  { id: "find-platform", category: "information", name: "Find the correct platform", verb: "Find" },
  { id: "find-gate", category: "information", name: "Find your flight on the board", verb: "Find" },
  { id: "scan-menu", category: "information", name: "Scan a menu", verb: "Scan" },
  { id: "find-room", category: "information", name: "Find today's meeting room", verb: "Find" },
  { id: "read-receipt", category: "information", name: "Read a receipt", verb: "Scan" },
  { id: "reply", category: "decision", name: "Reply to someone", verb: "Decide" },
  { id: "choose-route", category: "decision", name: "Choose a route", verb: "Decide" },
  { id: "spend", category: "decision", name: "Spend money wisely", verb: "Decide" },
  { id: "accept-decline", category: "decision", name: "Accept or decline", verb: "Decide" },
  { id: "prioritize", category: "decision", name: "Prioritize tasks", verb: "Decide" },
  { id: "voice-message", category: "listening", name: "Voice message", verb: "Listen" },
  { id: "announcement", category: "listening", name: "Airport announcement", verb: "Listen" },
  { id: "coffee-order", category: "listening", name: "Coffee order", verb: "Listen" },
  { id: "phone-call", category: "listening", name: "Phone call", verb: "Listen" },
  { id: "spot-diff", category: "observation", name: "Spot differences", verb: "Spot" },
  { id: "find-mistake", category: "observation", name: "Check for mistakes", verb: "Spot" },
  { id: "compare-docs", category: "observation", name: "Compare two documents", verb: "Compare" },
  { id: "verify-id", category: "observation", name: "Verify identity", verb: "Verify" },
  { id: "arrange-schedule", category: "organization", name: "Arrange today's schedule", verb: "Arrange" },
  { id: "pack", category: "organization", name: "Pack luggage", verb: "Arrange" },
  { id: "prioritize-mail", category: "organization", name: "Prioritize emails", verb: "Arrange" },
  { id: "remember-name", category: "memory", name: "Remember a person's name", verb: "Recall" },
  { id: "remember-code", category: "memory", name: "Remember a password", verb: "Recall" },
  { id: "remember-place", category: "memory", name: "Remember an address", verb: "Recall" },
  { id: "guess-emotion", category: "context", name: "Guess emotion", verb: "Read" },
  { id: "sarcasm", category: "context", name: "Understand sarcasm", verb: "Read" },
  { id: "read-lines", category: "context", name: "Read between the lines", verb: "Read" },
  { id: "interpret-feedback", category: "context", name: "Interpret feedback", verb: "Read" },
];
