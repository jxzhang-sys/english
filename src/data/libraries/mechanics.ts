import type { MechanicDef } from "./types";

export const mechanics: MechanicDef[] = [
  { id: "find", category: "information", verb: "Find", slot: "minigame" },
  { id: "spot", category: "observation", verb: "Spot", slot: "minigame" },
  { id: "listen", category: "listening", verb: "Listen", slot: "minigame" },
  { id: "memory", category: "memory", verb: "Recall", slot: "minigame" },
  { id: "arrange", category: "organization", verb: "Arrange", slot: "minigame" },
  { id: "reply", category: "decision", verb: "Decide", slot: "decision" },
  { id: "route", category: "decision", verb: "Decide", slot: "decision" },
  { id: "spend", category: "decision", verb: "Decide", slot: "decision" },
  { id: "accept-decline", category: "decision", verb: "Decide", slot: "decision" },
  { id: "prioritize", category: "decision", verb: "Decide", slot: "decision" },
];

export const minigameMechanics = mechanics.filter((m) => m.slot === "minigame");
export const decisionMechanics = mechanics.filter(
  (m) => m.slot === "decision" || m.slot === "either",
);
