import type { ExpressionSituationDef, VocabThemeDef } from "./types";

/**
 * High-value IELTS vocabulary grouped by theme.
 * Points resolve via language-bank ids (+ generator-local ids).
 */
export const vocabThemes: VocabThemeDef[] = [
  {
    id: "travel",
    label: "Travel & transport",
    pointIds: ["prolonged", "unforeseen", "inconvenience", "compensate", "out-of-our-hands"],
  },
  {
    id: "disruption",
    label: "Disruption",
    pointIds: ["unforeseen", "inconvenience", "reluctant", "hang-in-there", "keep-you-posted"],
  },
  {
    id: "work",
    label: "Work & critique",
    pointIds: ["constructive", "rationale", "prioritise", "trade-off", "iterate"],
  },
  {
    id: "feedback",
    label: "Feedback",
    pointIds: ["constructive", "rationale", "youve-got-a-point", "take-a-step-back", "shouldve-seen-that-coming"],
  },
  {
    id: "housing",
    label: "Housing",
    pointIds: ["drawback", "substantial", "spacious", "reassure", "reluctant"],
  },
  {
    id: "negotiation",
    label: "Negotiation",
    pointIds: ["raise-a-concern", "fair-enough", "im-not-buying-it", "sleep-on-it", "substantial"],
  },
  {
    id: "everyday",
    label: "Everyday life",
    pointIds: ["drizzle", "soaked", "courtesy", "inconvenience", "reluctant"],
  },
  {
    id: "service",
    label: "Customer service",
    pointIds: ["courtesy", "inconvenience", "compensate", "fair-enough", "keep-you-posted"],
  },
  {
    id: "money",
    label: "Money & shopping",
    pointIds: ["substantial", "reluctant", "fair-enough", "better-safe-than-sorry", "inconvenience"],
  },
  {
    id: "social",
    label: "Social plans",
    pointIds: ["courtesy", "keep-you-posted", "hang-in-there", "i-owe-you-one", "given-that"],
  },
  {
    id: "study",
    label: "Study & focus",
    pointIds: ["prioritise", "rationale", "constructive", "iterate", "trade-off"],
  },
  {
    id: "health",
    label: "Health & routines",
    pointIds: ["reluctant", "keep-that-in-mind", "hang-in-there", "better-safe-than-sorry", "make-it-on-time"],
  },
  {
    id: "focus",
    label: "Deep work",
    pointIds: ["prioritise", "iterate", "take-a-step-back", "rationale", "constructive"],
  },
];

/** Natural expressions grouped by situation. */
export const expressionSituations: ExpressionSituationDef[] = [
  {
    id: "travel",
    label: "Travel stress",
    pointIds: ["out-of-our-hands", "hang-in-there", "keep-you-posted", "it-slipped-my-mind"],
  },
  {
    id: "meetings",
    label: "Meetings",
    pointIds: ["take-a-step-back", "youve-got-a-point", "im-with-you-on-that", "shouldve-seen-that-coming"],
  },
  {
    id: "feedback",
    label: "Hard feedback",
    pointIds: ["youve-got-a-point", "shouldve-seen-that-coming", "fair-enough", "im-with-you-on-that"],
  },
  {
    id: "ordering",
    label: "Ordering",
    pointIds: ["fair-enough", "i-owe-you-one", "it-slipped-my-mind", "courtesy"],
  },
  {
    id: "small-talk",
    label: "Small talk",
    pointIds: ["hang-in-there", "i-owe-you-one", "keep-you-posted", "fair-enough"],
  },
  {
    id: "negotiation",
    label: "Pushback",
    pointIds: ["im-not-buying-it", "raise-a-concern", "sleep-on-it", "fair-enough"],
  },
  {
    id: "problems",
    label: "Problem-solving",
    pointIds: ["keep-that-in-mind", "better-safe-than-sorry", "hold-off", "fair-enough"],
  },
  {
    id: "polite-requests",
    label: "Polite requests",
    pointIds: ["keep-you-posted", "fair-enough", "courtesy", "hang-in-there"],
  },
  {
    id: "shopping",
    label: "Shopping friction",
    pointIds: ["fair-enough", "reluctant", "better-safe-than-sorry", "keep-that-in-mind"],
  },
  {
    id: "focus",
    label: "Getting focused",
    pointIds: ["take-a-step-back", "prioritise", "keep-that-in-mind", "hang-in-there"],
  },
];

export function pickThemePointIds(themeIds: string[], count: number) {
  const pool = themeIds.flatMap(
    (id) => vocabThemes.find((t) => t.id === id)?.pointIds ?? [],
  );
  return [...new Set(pool)];
}

export function pickSituationPointIds(situationIds: string[]) {
  return [
    ...new Set(
      situationIds.flatMap(
        (id) => expressionSituations.find((s) => s.id === id)?.pointIds ?? [],
      ),
    ),
  ];
}
