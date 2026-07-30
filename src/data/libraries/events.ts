import type { UnexpectedEventDef } from "./types";

export const unexpectedEvents: UnexpectedEventDef[] = [
  {
    id: "delay",
    label: "Delay",
    hookBody: "Something just slipped. The clock is no longer on your side.",
    tension: ["time", "pressure"],
    locations: "*",
    effects: [{ id: "time", delta: -6 }],
    decision: {
      prompt: "Delay hits. First move?",
      options: [
        { label: "Ask what’s going on", flag: "assertive" },
        { label: "Stay calm · wait it out", flag: "calm" },
        { label: "Vent first · then deal", flag: "vent", spend: { id: "battery", delta: -3 } },
      ],
    },
  },
  {
    id: "lost-wallet",
    label: "Lost wallet",
    hookBody: "Your wallet isn’t where it should be.",
    tension: ["money", "stress"],
    locations: "*",
    effects: [{ id: "money", delta: -15 }],
    decision: {
      prompt: "Wallet missing. What now?",
      options: [
        { label: "Retrace your steps", flag: "retrace", spend: { id: "time", delta: -5 } },
        { label: "Pay with phone", flag: "phone-pay", spend: { id: "battery", delta: -4 } },
        { label: "Ask for help", flag: "ask-help" },
      ],
    },
  },
  {
    id: "wrong-order",
    label: "Wrong order",
    hookBody: "What arrived is not what you asked for.",
    tension: ["time", "trust"],
    locations: ["coffee-shop", "restaurant", "supermarket"],
    effects: [{ id: "time", delta: -4 }],
    decision: {
      prompt: "Wrong order. How do you handle it?",
      options: [
        { label: "Politely send it back", flag: "polite" },
        { label: "Accept it · move on", flag: "accept-wrong" },
        { label: "Ask for a remake fast", flag: "assertive", spend: { id: "time", delta: -3 } },
      ],
    },
  },
  {
    id: "dead-battery",
    label: "Dead phone battery",
    hookBody: "Battery tipping into the red.",
    tension: ["battery", "memory"],
    locations: "*",
    effects: [{ id: "battery", delta: -12 }],
    decision: {
      prompt: "Battery dying. Protect what?",
      options: [
        { label: "Screenshot what you need", flag: "screenshot", spend: { id: "battery", delta: -2 } },
        { label: "Find a charger", flag: "charger", spend: { id: "money", delta: -4 } },
        { label: "Go analog · ask people", flag: "analog" },
      ],
    },
  },
  {
    id: "heavy-rain",
    label: "Heavy rain",
    hookBody: "The sky just changed its mind.",
    tension: ["time", "risk"],
    locations: ["apartment", "train-station", "coffee-shop", "supermarket", "gym", "restaurant"],
    effects: [{ id: "time", delta: -3 }],
    decision: {
      prompt: "Heavy rain. How do you move?",
      options: [
        { label: "Wait it out", flag: "hold", spend: { id: "time", delta: -5 } },
        { label: "Spend on a ride", flag: "uber", spend: { id: "money", delta: -9 } },
        { label: "Walk anyway", flag: "walk", spend: { id: "time", delta: -4 } },
      ],
    },
  },
  {
    id: "schedule-change",
    label: "Schedule change",
    hookBody: "The plan you had is no longer the plan.",
    tension: ["time", "pressure"],
    locations: ["office", "coworking", "airport", "hotel", "train-station"],
    effects: [{ id: "time", delta: -5 }],
    decision: {
      prompt: "Schedule changed. Your call?",
      options: [
        { label: "Confirm the new time", flag: "confirm" },
        { label: "Push back politely", flag: "push-back" },
        { label: "Ask for options", flag: "options" },
      ],
    },
  },
  {
    id: "card-declined",
    label: "Card declined",
    hookBody: "The machine beeps. Not in your favor.",
    tension: ["money", "embarrassment"],
    locations: ["supermarket", "restaurant", "coffee-shop", "hotel", "train-station"],
    effects: [],
    decision: {
      prompt: "Card declined. Next move?",
      options: [
        { label: "Try another card", flag: "retry-card" },
        { label: "Pay cash", flag: "cash", spend: { id: "money", delta: -8 } },
        { label: "Step aside · sort it", flag: "step-aside", spend: { id: "time", delta: -4 } },
      ],
    },
  },
  {
    id: "wrong-address",
    label: "Wrong address",
    hookBody: "You’re in the right neighborhood. Wrong door.",
    tension: ["time", "stress"],
    locations: ["apartment", "hotel", "office", "coworking"],
    effects: [{ id: "time", delta: -4 }],
    decision: {
      prompt: "Wrong address. Fix it how?",
      options: [
        { label: "Double-check the pin", flag: "recheck", spend: { id: "battery", delta: -2 } },
        { label: "Call the person", flag: "call", spend: { id: "battery", delta: -3 } },
        { label: "Ask reception / a stranger", flag: "ask-help" },
      ],
    },
  },
  {
    id: "elevator-broken",
    label: "Elevator broken",
    hookBody: "Out of order. Stairs it is.",
    tension: ["time", "pressure"],
    locations: ["apartment", "office", "hotel", "coworking", "gym"],
    effects: [{ id: "time", delta: -5 }],
    decision: {
      prompt: "Lift’s dead. What do you do?",
      options: [
        { label: "Take the stairs", flag: "stairs", spend: { id: "time", delta: -4 } },
        { label: "Wait for a fix", flag: "wait", spend: { id: "time", delta: -7 } },
        { label: "Reschedule from here", flag: "reschedule" },
      ],
    },
  },
  {
    id: "queue-too-long",
    label: "Queue too long",
    hookBody: "The line is a small forever.",
    tension: ["time", "pressure"],
    locations: ["coffee-shop", "supermarket", "airport", "train-station", "restaurant"],
    effects: [{ id: "time", delta: -3 }],
    decision: {
      prompt: "Queue is endless. Your move?",
      options: [
        { label: "Stay in line", flag: "queue", spend: { id: "time", delta: -6 } },
        { label: "Skip / find another option", flag: "skip" },
        { label: "Ask if there’s a faster lane", flag: "ask-help" },
      ],
    },
  },
];

export function eventsForLocation(locationId: string) {
  return unexpectedEvents.filter(
    (e) => e.locations === "*" || e.locations.includes(locationId as never),
  );
}
