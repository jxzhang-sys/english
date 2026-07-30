import type { LanguagePoint } from "@/lib/types";

/** Shared bank so later episodes can recycle earlier language naturally. */
export const languageBank: Record<string, LanguagePoint> = {
  // ——— Episode 1 core ———
  drawback: {
    id: "drawback",
    kind: "vocabulary",
    phrase: "drawback",
    meaning: "A disadvantage or negative side of something otherwise good.",
    pronunciation: "/ˈdrɔːbæk/",
    usage: "Common in IELTS Writing/Speaking when weighing pros and cons.",
    examples: [
      "The main drawback is the commute.",
      "One drawback of remote work is loneliness.",
    ],
    realLifeWhy:
      "Lets you sound balanced — not just positive or negative — in meetings, emails, and essays.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  reassure: {
    id: "reassure",
    kind: "vocabulary",
    phrase: "reassure",
    meaning: "To say or do something that makes someone feel less worried.",
    pronunciation: "/ˌriːəˈʃʊə/",
    usage: "Useful when handling concerns politely.",
    examples: [
      "She tried to reassure me about the contract.",
      "Nothing you say can reassure me until I see proof.",
    ],
    realLifeWhy:
      "Essential for soft skills: calming clients, managers, or landlords without sounding weak.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  reluctant: {
    id: "reluctant",
    kind: "vocabulary",
    phrase: "reluctant",
    meaning: "Unwilling or hesitant to do something.",
    pronunciation: "/rɪˈlʌktənt/",
    usage: "Often followed by to + verb.",
    examples: [
      "I'm reluctant to sign today.",
      "He seemed reluctant to admit the mistake.",
    ],
    realLifeWhy:
      "Helps you describe hesitation precisely — a high-band move in IELTS Speaking Part 3.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  substantial: {
    id: "substantial",
    kind: "vocabulary",
    phrase: "substantial",
    meaning: "Large in amount, importance, or value.",
    pronunciation: "/səbˈstænʃəl/",
    usage: "Stronger and more formal than “big” or “a lot”.",
    examples: [
      "That's a substantial deposit.",
      "We made substantial progress this quarter.",
    ],
    realLifeWhy:
      "Upgrades everyday adjectives into academic/professional register for IELTS and work.",
    cefr: "C1",
    ieltsBand: "7.0–7.5",
  },
  spacious: {
    id: "spacious",
    kind: "vocabulary",
    phrase: "spacious",
    meaning: "Having a lot of space; roomy.",
    pronunciation: "/ˈspeɪʃəs/",
    usage: "Common in housing, offices, and descriptive writing.",
    examples: [
      "The photos made it look more spacious than it is.",
      "We're looking for a spacious coworking desk.",
    ],
    realLifeWhy:
      "A precise descriptive adjective examiners expect in housing/lifestyle topics.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "sleep-on-it": {
    id: "sleep-on-it",
    kind: "collocation",
    phrase: "sleep on it",
    meaning: "Take more time to decide, usually overnight.",
    pronunciation: "/sliːp ɒn ɪt/",
    usage: "Polite way to pause a decision without rejecting it.",
    examples: [
      "I'll sleep on it and message you tomorrow.",
      "Don't rush — sleep on it.",
    ],
    realLifeWhy:
      "Buys you thinking time in negotiations without sounding indecisive or rude.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "keep-that-in-mind": {
    id: "keep-that-in-mind",
    kind: "collocation",
    phrase: "keep that in mind",
    meaning: "Remember this when deciding or acting later.",
    pronunciation: "/kiːp ðæt ɪn maɪnd/",
    usage: "Soft warning or reminder in conversation.",
    examples: [
      "Keep that in mind before you sign.",
      "I'll keep that in mind for the next draft.",
    ],
    realLifeWhy:
      "Natural in meetings and advice-giving — sounds cooperative, not bossy.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "raise-a-concern": {
    id: "raise-a-concern",
    kind: "collocation",
    phrase: "raise a concern",
    meaning: "Politely mention a worry or problem.",
    pronunciation: "/reɪz ə kənˈsɜːn/",
    usage: "Professional alternative to “complain about”.",
    examples: [
      "I'd like to raise a concern about the crack.",
      "She raised a concern about the timeline.",
    ],
    realLifeWhy:
      "IELTS + workplace gold: firm without sounding emotional or aggressive.",
    cefr: "C1",
    ieltsBand: "7.0–7.5",
  },
  "fair-enough": {
    id: "fair-enough",
    kind: "expression",
    phrase: "Fair enough",
    meaning: "I accept your point; that seems reasonable.",
    pronunciation: "/feər ɪˈnʌf/",
    usage: "Agreeing with a reason even if you're not thrilled.",
    examples: [
      "Fair enough — I can see why you'd want proof.",
      "A: It's weather-related. B: Fair enough.",
    ],
    realLifeWhy:
      "Keeps disagreements adult and calm — native-like turn-taking.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "im-not-buying-it": {
    id: "im-not-buying-it",
    kind: "expression",
    phrase: "I'm not buying it",
    highlights: ["not buying it", "I'm not buying it"],
    meaning: "I don't believe that explanation.",
    pronunciation: "/aɪm nɒt ˈbaɪɪŋ ɪt/",
    usage: "Informal skepticism; soften with tone if needed.",
    examples: [
      "He blamed traffic again. I'm not buying it.",
      "Nice story — I'm not buying it.",
    ],
    realLifeWhy:
      "Lets you challenge weak excuses without a long argument.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "while-concession": {
    id: "while-concession",
    kind: "grammar",
    phrase: "While…, …",
    highlights: ["While"],
    meaning:
      "Concession: admit one fact, then present a contrasting point of equal weight.",
    usage:
      "While + clause, main clause. Stronger and more academic than “but”.",
    examples: [
      "While the flat is charming, the crack still concerns me.",
      "While I see your point, the timing feels rushed.",
    ],
    realLifeWhy:
      "Core Band 7 structure for balanced opinions in IELTS Writing Task 2 and Speaking.",
    cefr: "C1",
    ieltsBand: "7.0–7.5",
  },

  // ——— Episode 2 core ———
  prolonged: {
    id: "prolonged",
    kind: "vocabulary",
    phrase: "prolonged",
    meaning: "Continuing for a long time, often longer than expected.",
    pronunciation: "/prəˈlɒŋd/",
    usage: "Common with delay, illness, discussion, silence.",
    examples: [
      "A prolonged delay at the gate.",
      "After a prolonged silence, she answered.",
    ],
    realLifeWhy:
      "More precise than “long” — lifts descriptive language toward C1.",
    cefr: "C1",
    ieltsBand: "7.0–7.5",
  },
  inconvenience: {
    id: "inconvenience",
    kind: "vocabulary",
    phrase: "inconvenience",
    meaning: "Trouble or difficulty caused to someone.",
    pronunciation: "/ˌɪnkənˈviːniəns/",
    usage: "Formal apology language; also a verb: to inconvenience someone.",
    examples: [
      "Sorry for the inconvenience.",
      "The diversion caused considerable inconvenience.",
    ],
    realLifeWhy:
      "Standard in customer service, airports, and formal emails.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  compensate: {
    id: "compensate",
    kind: "vocabulary",
    phrase: "compensate",
    meaning: "To give something (often money) for a loss or inconvenience.",
    pronunciation: "/ˈkɒmpənseɪt/",
    usage: "Often: compensate someone for something.",
    examples: [
      "Will the airline compensate passengers for the delay?",
      "Nothing fully compensates for lost time.",
    ],
    realLifeWhy:
      "Key for complaints, consumer rights, and IELTS social topics.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  unforeseen: {
    id: "unforeseen",
    kind: "vocabulary",
    phrase: "unforeseen",
    meaning: "Not expected or predicted.",
    pronunciation: "/ˌʌnfɔːˈsiːn/",
    usage: "Collocates with circumstances, delays, consequences.",
    examples: [
      "Unforeseen weather delayed the flight.",
      "Due to unforeseen circumstances…",
    ],
    realLifeWhy:
      "Polished way to explain disruption without sounding careless.",
    cefr: "C1",
    ieltsBand: "7.0–7.5",
  },
  courtesy: {
    id: "courtesy",
    kind: "vocabulary",
    phrase: "courtesy",
    meaning: "Polite behaviour; a polite action done for someone.",
    pronunciation: "/ˈkɜːtəsi/",
    usage: "as a courtesy; common courtesy; courtesy of…",
    examples: [
      "As a courtesy, they offered water and updates.",
      "Calling ahead is basic courtesy.",
    ],
    realLifeWhy:
      "Helps you talk about social norms and soft skills with precision.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "out-of-our-hands": {
    id: "out-of-our-hands",
    kind: "collocation",
    phrase: "out of our hands",
    meaning: "We cannot control this anymore.",
    pronunciation: "/aʊt əv aʊə hændz/",
    usage: "Often for weather, policy, or higher decisions.",
    examples: [
      "The weather delay is out of our hands.",
      "Once it's filed, it's out of our hands.",
    ],
    realLifeWhy:
      "Sets boundaries calmly when explaining limits at work or travel.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "keep-you-posted": {
    id: "keep-you-posted",
    kind: "collocation",
    phrase: "keep you posted",
    meaning: "Continue to give you updates.",
    pronunciation: "/kiːp juː ˈpəʊstɪd/",
    usage: "Friendly professional alternative to “I'll tell you later”.",
    examples: [
      "I'll keep you posted on boarding.",
      "Keep me posted if anything changes.",
    ],
    realLifeWhy:
      "Natural status language for teams, travel, and group chats.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "hang-in-there": {
    id: "hang-in-there",
    kind: "collocation",
    phrase: "hang in there",
    meaning: "Stay strong; don't give up yet.",
    pronunciation: "/hæŋ ɪn ðeə/",
    usage: "Comforting someone through a rough stretch.",
    examples: [
      "Hang in there — boarding should start soon.",
      "Hang in there; the week is almost over.",
    ],
    realLifeWhy:
      "Warm encouragement natives use constantly — softens hard moments.",
    cefr: "B2",
    ieltsBand: "6.0–6.5",
  },
  "it-slipped-my-mind": {
    id: "it-slipped-my-mind",
    kind: "expression",
    phrase: "It slipped my mind",
    meaning: "I forgot, without meaning to.",
    pronunciation: "/ɪt slɪpt maɪ maɪnd/",
    usage: "Softer than “I forgot.”",
    examples: [
      "Replying slipped my mind.",
      "It completely slipped my mind that today was the deadline.",
    ],
    realLifeWhy:
      "Apologises for forgetfulness without sounding careless or dishonest.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "i-owe-you-one": {
    id: "i-owe-you-one",
    kind: "expression",
    phrase: "I owe you one",
    meaning: "Thank you — I'll return the favour.",
    pronunciation: "/aɪ əʊ juː wʌn/",
    usage: "Casual gratitude after someone helps you.",
    examples: [
      "Thanks for the coffee — I owe you one.",
      "You covered for me. I owe you one.",
    ],
    realLifeWhy:
      "Builds social reciprocity in a light, native way.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "given-that": {
    id: "given-that",
    kind: "grammar",
    phrase: "Given that…",
    highlights: ["Given that"],
    meaning:
      "Considering / in view of a fact — introduces a reason for your conclusion.",
    usage: "Given that + clause, result clause. More formal than “because”.",
    examples: [
      "Given that the delay is weather-related, complaining won't help.",
      "Given that time is limited, let's prioritise.",
    ],
    realLifeWhy:
      "High-value IELTS Writing connector for reasoned arguments.",
    cefr: "C1",
    ieltsBand: "7.0–7.5",
  },

  // ——— Episode 3 core ———
  constructive: {
    id: "constructive",
    kind: "vocabulary",
    phrase: "constructive",
    meaning: "Helpful and intended to improve something, not just criticise.",
    pronunciation: "/kənˈstrʌktɪv/",
    usage: "constructive feedback / criticism / discussion",
    examples: [
      "That was constructive feedback.",
      "Let's keep this constructive.",
    ],
    realLifeWhy:
      "Frames critique as growth — critical for design, management, IELTS opinion tasks.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "trade-off": {
    id: "trade-off",
    kind: "vocabulary",
    phrase: "trade-off",
    meaning: "A balance between two opposing things, where you lose one to gain another.",
    pronunciation: "/ˈtreɪd ɒf/",
    usage: "There's always a trade-off between X and Y.",
    examples: [
      "There's a trade-off between speed and quality.",
      "Every design choice involves a trade-off.",
    ],
    realLifeWhy:
      "Core analytical noun for IELTS Task 2 and product/work discussions.",
    cefr: "C1",
    ieltsBand: "7.0–7.5",
  },
  iterate: {
    id: "iterate",
    kind: "vocabulary",
    phrase: "iterate",
    meaning: "To improve something through repeated cycles of change.",
    pronunciation: "/ˈɪtəreɪt/",
    usage: "Tech/product English: iterate on a design / idea.",
    examples: [
      "We'll iterate on the onboarding flow.",
      "Let's iterate rather than debate forever.",
    ],
    realLifeWhy:
      "Modern workplace verb that signals growth mindset and process literacy.",
    cefr: "C1",
    ieltsBand: "7.0–8.0",
  },
  rationale: {
    id: "rationale",
    kind: "vocabulary",
    phrase: "rationale",
    meaning: "The set of reasons for a decision or belief.",
    pronunciation: "/ˌræʃəˈnɑːl/",
    usage: "Explain the rationale behind…",
    examples: [
      "What's the rationale behind asking for permissions so early?",
      "I need a clearer rationale for this change.",
    ],
    realLifeWhy:
      "Lets you ask “why” professionally — interviews, reviews, academic speech.",
    cefr: "C1",
    ieltsBand: "7.0–7.5",
  },
  prioritise: {
    id: "prioritise",
    kind: "vocabulary",
    phrase: "prioritise",
    meaning: "To treat something as more important than other things.",
    pronunciation: "/praɪˈɒrɪtaɪz/",
    usage: "British spelling common in IELTS; US: prioritize.",
    examples: [
      "We should prioritise clarity over decoration.",
      "Given the deadline, let's prioritise the core path.",
    ],
    realLifeWhy:
      "Decision-making verb for work and Task 2 “importance” questions.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "take-a-step-back": {
    id: "take-a-step-back",
    kind: "collocation",
    phrase: "take a step back",
    meaning: "Pause and look at the bigger picture.",
    pronunciation: "/teɪk ə step bæk/",
    usage: "Resets tense discussion without shutting people down.",
    examples: [
      "Let's take a step back — what problem are we solving?",
      "I need to take a step back before deciding.",
    ],
    realLifeWhy:
      "De-escalates conflict while sounding thoughtful and in control.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "im-with-you-on-that": {
    id: "im-with-you-on-that",
    kind: "collocation",
    phrase: "I'm with you on that",
    meaning: "I agree with you on this part.",
    pronunciation: "/aɪm wɪð juː ɒn ðæt/",
    usage: "Builds alliance while you negotiate the rest.",
    examples: [
      "I'm with you on simplifying the header.",
      "I'm with you on that — the flow feels rushed.",
    ],
    realLifeWhy:
      "Agreement language that keeps collaboration open.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "see-that-coming": {
    id: "see-that-coming",
    kind: "collocation",
    phrase: "see that coming",
    meaning: "Anticipate that outcome in advance.",
    pronunciation: "/siː ðæt ˈkʌmɪŋ/",
    usage: "Often: I should've seen that coming.",
    examples: [
      "I should've seen that coming.",
      "Nobody saw that coming.",
    ],
    realLifeWhy:
      "Reflective phrase for ownership after feedback — mature and human.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "youve-got-a-point": {
    id: "youve-got-a-point",
    kind: "expression",
    phrase: "You've got a point",
    meaning: "I see your logic; that argument is valid.",
    pronunciation: "/juːv ɡɒt ə pɔɪnt/",
    usage: "Agree with part of criticism without collapsing.",
    examples: [
      "You've got a point about the contrast.",
      "Okay — you've got a point. Let's adjust that.",
    ],
    realLifeWhy:
      "Accepts feedback gracefully — high social intelligence in English.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "shouldve-seen-that-coming": {
    id: "shouldve-seen-that-coming",
    kind: "expression",
    phrase: "I should've seen that coming",
    meaning: "I regret not anticipating this earlier.",
    pronunciation: "/aɪ ˈʃʊdəv siːn ðæt ˈkʌmɪŋ/",
    usage: "Honest, slightly rueful ownership.",
    examples: [
      "The edge case broke it. I should've seen that coming.",
      "Looking back, I should've seen that coming.",
    ],
    realLifeWhy:
      "Shows reflection — valued in interviews and performance conversations.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "not-only-but-also": {
    id: "not-only-but-also",
    kind: "grammar",
    phrase: "Not only… but also…",
    highlights: ["Not only", "but also"],
    meaning:
      "Emphasises two related points; the second often adds unexpected weight.",
    usage:
      "Not only + verb phrase, but also + verb phrase. Invert after “not only” in formal writing: Not only did we…",
    examples: [
      "Not only is the flow unclear, but it also asks for permissions too early.",
      "Not only did she listen — she also offered a next step.",
    ],
    realLifeWhy:
      "Classic Band 7–8 emphasis structure for essays and polished speech.",
    cefr: "C1",
    ieltsBand: "7.0–8.0",
  },

  drizzle: {
    id: "drizzle",
    kind: "vocabulary",
    phrase: "drizzle",
    meaning: "Light rain that falls in very fine drops.",
    usage: "Noun or verb: a light drizzle / it’s starting to drizzle.",
    examples: [
      "It’s only drizzle now — but maps says heavier rain in ten.",
      "We left in the drizzle and still arrived soaked.",
    ],
    realLifeWhy: "Everyday weather talk; more precise than just saying “rain”.",
    cefr: "B2",
    ieltsBand: "6.0–6.5",
  },
  soaked: {
    id: "soaked",
    kind: "vocabulary",
    phrase: "soaked",
    meaning: "Completely wet.",
    usage: "Often soaked through / get soaked.",
    examples: [
      "If you walk it, you’ll be soaked before Willow Court.",
      "My jacket’s fine — my shoes are soaked.",
    ],
    realLifeWhy: "Natural consequence language for weather and travel fails.",
    cefr: "B2",
    ieltsBand: "6.0–6.5",
  },
  "better-safe-than-sorry": {
    id: "better-safe-than-sorry",
    kind: "expression",
    phrase: "better safe than sorry",
    meaning: "It’s wiser to be careful than to risk a bad outcome.",
    usage: "Complete sentence or shrug-line before a cautious choice.",
    examples: [
      "Uber’s £9 — better safe than sorry.",
      "Take the jacket. Better safe than sorry.",
    ],
    realLifeWhy: "Classic decision phrase when risk is small but annoying.",
    cefr: "B2",
    ieltsBand: "6.0–7.0",
  },
  "make-it-on-time": {
    id: "make-it-on-time",
    kind: "collocation",
    phrase: "make it on time",
    meaning: "Arrive by the required time.",
    usage: "make it on time / make it there on time.",
    examples: [
      "If we leave now, we’ll make it on time.",
      "I won’t make it on time in this drizzle.",
    ],
    realLifeWhy: "Core punctuality phrase for meetings, trains, viewings.",
    cefr: "B2",
    ieltsBand: "6.0–6.5",
  },
  "hold-off": {
    id: "hold-off",
    kind: "collocation",
    phrase: "hold off",
    meaning: "Wait before doing something; delay an action.",
    usage: "hold off (on) + -ing / hold off until…",
    examples: [
      "Hold off until the drizzle passes.",
      "I’d hold off on leaving — radar looks messy.",
    ],
    realLifeWhy: "Useful for delaying under uncertainty without sounding weak.",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
  "in-case": {
    id: "in-case",
    kind: "grammar",
    phrase: "in case + clause",
    highlights: ["in case"],
    meaning: "Do something to prepare for a possible situation.",
    usage: "in case + present for future possibility (not “if”).",
    examples: [
      "Take a jacket in case it gets heavier.",
      "Screenshot the code in case your battery dies.",
    ],
    realLifeWhy: "Separates preparation (in case) from conditions (if).",
    cefr: "B2",
    ieltsBand: "6.5–7.0",
  },
};

export function pickLanguage(ids: string[]): LanguagePoint[] {
  return ids.map((id) => {
    const point = languageBank[id];
    if (!point) throw new Error(`Missing language point: ${id}`);
    return point;
  });
}
