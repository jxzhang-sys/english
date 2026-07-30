import type { ObjectiveDef } from "./types";

export const objectives: ObjectiveDef[] = [
  {
    id: "arrive-on-time",
    title: "Arrive on time",
    goal: "Get there before it matters",
    teaser: "The clock is the antagonist.",
    locations: [
      "office",
      "airport",
      "train-station",
      "apartment",
      "coffee-shop",
      "gym",
      "coworking",
      "hotel",
      "library",
      "restaurant",
    ],
    emotion: "nervousness",
    curiosity: [
      "Are they already waiting?",
      "Is the delay real — or negotiable?",
      "Will a shortcut actually help?",
    ],
    decisionPrompts: [
      {
        prompt: "You’re cutting it fine. How do you move?",
        options: [
          { label: "Leave now", flag: "rush", spend: { id: "time", delta: -6 } },
          { label: "Spend to go faster", flag: "spend-speed", spend: { id: "money", delta: -8 } },
          { label: "Message that you’re late", flag: "honest", spend: { id: "battery", delta: -2 } },
        ],
      },
      {
        prompt: "Someone asks if you’ll make it.",
        options: [
          { label: "Yes — on my way", flag: "clear" },
          { label: "Maybe · I’ll keep you posted", flag: "vague" },
          { label: "I might miss it", flag: "honest" },
        ],
      },
    ],
    successFlags: ["clear", "rush", "spend-speed"],
    reflect: {
      lookingBack: [
        "Time was the pressure. How you spent it was the choice.",
        "Arriving wasn’t luck. It was a sequence of small decisions.",
      ],
      quotes: ["I’ll keep you posted.", "On my way.", "Hang in there."],
      altOutcomes: [
        "You could have spent money for speed — or told the truth earlier.",
        "Waiting might have cost the slot. Rushing might have cost composure.",
      ],
    },
  },
  {
    id: "buy-something",
    title: "Buy something",
    goal: "Get what you came for without the day collapsing",
    teaser: "A simple purchase. A few complications.",
    locations: ["coffee-shop", "supermarket", "restaurant"],
    emotion: "curiosity",
    curiosity: [
      "Is the price worth the queue?",
      "Will the card behave?",
      "Is this actually what you ordered?",
    ],
    decisionPrompts: [
      {
        prompt: "What do you prioritise at the counter?",
        options: [
          { label: "Speed", flag: "speed", spend: { id: "time", delta: -2 } },
          { label: "Getting it right", flag: "accuracy", spend: { id: "time", delta: -4 } },
          { label: "Saving money", flag: "frugal", spend: { id: "money", delta: -3 } },
        ],
      },
      {
        prompt: "Something’s off with the order.",
        options: [
          { label: "Send it back politely", flag: "polite" },
          { label: "Accept and leave", flag: "accept-wrong" },
          { label: "Ask for a remake", flag: "assertive" },
        ],
      },
    ],
    successFlags: ["accuracy", "polite", "assertive"],
    reflect: {
      lookingBack: [
        "A purchase is never only a purchase when time and money are watching.",
      ],
      quotes: ["Fair enough.", "I’ll take it.", "Could you remake that?"],
      altOutcomes: [
        "Accepting the wrong thing would have been faster — and smaller.",
      ],
    },
  },
  {
    id: "solve-misunderstanding",
    title: "Solve a misunderstanding",
    goal: "Clear the air without making it worse",
    teaser: "Someone heard the wrong version.",
    locations: ["office", "restaurant", "coworking", "apartment"],
    emotion: "embarrassment",
    curiosity: [
      "Was it a mistake — or intentional?",
      "Do you defend, apologise, or reframe?",
    ],
    decisionPrompts: [
      {
        prompt: "How do you open the conversation?",
        options: [
          { label: "Own the miss", flag: "own" },
          { label: "Clarify the facts", flag: "clarify" },
          { label: "Ask what they heard", flag: "listen-first" },
        ],
      },
      {
        prompt: "How do you close it?",
        options: [
          { label: "Propose a next step", flag: "next-step" },
          { label: "Agree to disagree for now", flag: "pause" },
          { label: "Apologise and move on", flag: "apology" },
        ],
      },
    ],
    successFlags: ["own", "clarify", "next-step"],
    reflect: {
      lookingBack: [
        "Misunderstandings don’t dissolve. They’re decided.",
      ],
      quotes: [
        "You've got a point.",
        "I should've seen that coming.",
        "Let's take a step back.",
      ],
      altOutcomes: [
        "Defending harder might have felt better — and landed worse.",
      ],
    },
  },
  {
    id: "prepare-presentation",
    title: "Prepare a presentation",
    goal: "Get the deck ready before the room fills",
    teaser: "Slides, nerves, and a deadline.",
    locations: ["office", "library", "coworking"],
    emotion: "hope",
    curiosity: [
      "What’s the one slide that actually matters?",
      "Will feedback help — or freeze you?",
    ],
    decisionPrompts: [
      {
        prompt: "You have limited time. What do you cut?",
        options: [
          { label: "Polish visuals", flag: "polish", spend: { id: "time", delta: -5 } },
          { label: "Rehearse out loud", flag: "rehearse", spend: { id: "time", delta: -6 } },
          { label: "Ask for a quick review", flag: "review", spend: { id: "credibility", delta: 5 } },
        ],
      },
      {
        prompt: "Feedback lands. Your response?",
        options: [
          { label: "You've got a point", flag: "open" },
          { label: "Defend the structure", flag: "defend" },
          { label: "Take a step back", flag: "reset" },
        ],
      },
    ],
    successFlags: ["rehearse", "open", "reset"],
    reflect: {
      lookingBack: [
        "The presentation wasn’t the product. Your decisions under time were.",
      ],
      quotes: ["Let's take a step back.", "You've got a point."],
      altOutcomes: [
        "More polish, less rehearsal — a different kind of risk.",
      ],
    },
  },
  {
    id: "find-apartment",
    title: "Find an apartment",
    goal: "Decide on a place before someone else does",
    teaser: "Pressure, charm, and a deposit.",
    locations: ["apartment"],
    emotion: "curiosity",
    curiosity: [
      "Which drawback is real?",
      "Is rushing smart — or expensive?",
    ],
    decisionPrompts: [
      {
        prompt: "There’s a crack. They say it’s fine.",
        options: [
          { label: "Raise a concern", flag: "direct" },
          { label: "Stay quiet · decide later", flag: "quiet" },
          { label: "I’m not buying it", flag: "blunt" },
        ],
      },
      {
        prompt: "Deposit is substantial. Answer today?",
        options: [
          { label: "Sleep on it", flag: "pause" },
          { label: "Written confirmation first", flag: "written" },
          { label: "Take it now", flag: "commit", spend: { id: "money", delta: -50 } },
        ],
      },
    ],
    successFlags: ["direct", "written", "pause"],
    reflect: {
      lookingBack: [
        "The flat was a maybe. Your decisions weren’t.",
      ],
      quotes: ["I'll sleep on it.", "I'm not buying it.", "Fair enough."],
      altOutcomes: [
        "Saying yes today ends the hunt — and the doubt.",
      ],
    },
  },
  {
    id: "catch-flight",
    title: "Catch a flight",
    goal: "Get in the air today",
    teaser: "Boarding is a moving target.",
    locations: ["airport", "train-station"],
    emotion: "nervousness",
    curiosity: [
      "Is the earlier connection real?",
      "What do you spend minutes on?",
    ],
    decisionPrompts: [
      {
        prompt: "Boarding pressure. First priority?",
        options: [
          { label: "Confirm gate", flag: "confirm-gate", spend: { id: "time", delta: -2 } },
          { label: "Ask about compensation", flag: "assertive", spend: { id: "time", delta: -8 } },
          { label: "Stay put · save energy", flag: "calm" },
        ],
      },
      {
        prompt: "An earlier option appears. Risk it?",
        options: [
          { label: "Chase it", flag: "gamble", spend: { id: "time", delta: -10 } },
          { label: "Keep your seat", flag: "steady" },
        ],
      },
    ],
    successFlags: ["confirm-gate", "steady", "calm"],
    reflect: {
      lookingBack: [
        "Weather and systems were out of your hands. Your minutes weren’t.",
      ],
      quotes: ["Out of our hands.", "Hang in there.", "Keep you posted."],
      altOutcomes: [
        "Chasing the earlier door could have won the day — or closed both.",
      ],
    },
  },
  {
    id: "finish-meeting",
    title: "Finish a meeting",
    goal: "Leave with a clear next step",
    teaser: "The room wants an ending.",
    locations: ["office", "coworking"],
    emotion: "relief",
    curiosity: [
      "Who owns the next step?",
      "Can you close without looking defensive?",
    ],
    decisionPrompts: [
      {
        prompt: "Hard feedback lands.",
        options: [
          { label: "You've got a point", flag: "open" },
          { label: "Take a step back", flag: "reset" },
          { label: "Defend the choice", flag: "defend" },
        ],
      },
      {
        prompt: "How do you close?",
        options: [
          { label: "Own it · options tomorrow", flag: "own" },
          { label: "Propose pairing", flag: "collab" },
          { label: "Decide solo later", flag: "solo" },
        ],
      },
    ],
    successFlags: ["reset", "own", "collab"],
    reflect: {
      lookingBack: [
        "Meetings end when someone chooses an ending.",
      ],
      quotes: [
        "I'm with you on that.",
        "I should've seen that coming.",
        "Let's take a step back.",
      ],
      altOutcomes: [
        "Walking out to decide alone cools the room differently.",
      ],
    },
  },
  {
    id: "return-package",
    title: "Return a package",
    goal: "Get the return done before the window closes",
    teaser: "A box, a queue, a policy.",
    locations: ["supermarket", "train-station"],
    emotion: "regret",
    curiosity: [
      "Is the receipt enough?",
      "Will they argue the condition?",
    ],
    decisionPrompts: [
      {
        prompt: "Desk asks why you’re returning it.",
        options: [
          { label: "Damaged · show proof", flag: "proof" },
          { label: "Changed my mind", flag: "changed" },
          { label: "Wrong item delivered", flag: "wrong-item" },
        ],
      },
      {
        prompt: "They offer store credit instead of cash.",
        options: [
          { label: "Take credit", flag: "credit" },
          { label: "Ask for cash", flag: "cash-back" },
          { label: "Hold off · come back", flag: "hold", spend: { id: "time", delta: -5 } },
        ],
      },
    ],
    successFlags: ["proof", "cash-back", "wrong-item"],
    reflect: {
      lookingBack: [
        "Returns are negotiations wearing a receipt.",
      ],
      quotes: ["Fair enough.", "I’d like a refund.", "Keep that in mind."],
      altOutcomes: [
        "Store credit would have been faster — and less useful.",
      ],
    },
  },
  {
    id: "book-hotel",
    title: "Book a hotel",
    goal: "Secure a room that won’t surprise you tonight",
    teaser: "Rates, rooms, and fine print.",
    locations: ["hotel"],
    emotion: "hope",
    curiosity: [
      "Is the cheap rate a trap?",
      "What detail on the booking is wrong?",
    ],
    decisionPrompts: [
      {
        prompt: "Two rates. What’s your trade-off?",
        options: [
          { label: "Cheaper · flexible cancel", flag: "flexible", spend: { id: "money", delta: -40 } },
          { label: "Prepaid · lower price", flag: "prepaid", spend: { id: "money", delta: -28 } },
          { label: "Hold off · compare once more", flag: "hold", spend: { id: "time", delta: -4 } },
        ],
      },
      {
        prompt: "Reception offers an upgrade for a fee.",
        options: [
          { label: "Take it", flag: "upgrade", spend: { id: "money", delta: -20 } },
          { label: "Decline politely", flag: "decline" },
          { label: "Ask what’s included", flag: "clarify" },
        ],
      },
    ],
    successFlags: ["flexible", "clarify", "decline"],
    reflect: {
      lookingBack: [
        "A booking is a bet on comfort under incomplete information.",
      ],
      quotes: ["Better safe than sorry.", "Fair enough.", "I’ll take it."],
      altOutcomes: [
        "Prepaid would have saved money — and options.",
      ],
    },
  },
  {
    id: "meet-someone",
    title: "Meet someone",
    goal: "Find them, connect, don’t ghost the moment",
    teaser: "A person is waiting somewhere nearby.",
    locations: [
      "coffee-shop",
      "restaurant",
      "train-station",
      "hotel",
      "coworking",
      "gym",
      "library",
      "airport",
    ],
    emotion: "curiosity",
    curiosity: [
      "Are they already here?",
      "Do you text first — or look harder?",
    ],
    decisionPrompts: [
      {
        prompt: "You can’t see them yet.",
        options: [
          { label: "Message where you are", flag: "clear", spend: { id: "battery", delta: -2 } },
          { label: "Keep looking", flag: "search", spend: { id: "time", delta: -4 } },
          { label: "Wait at the entrance", flag: "wait", spend: { id: "time", delta: -5 } },
        ],
      },
      {
        prompt: "They’re running late.",
        options: [
          { label: "Hang in there · wait", flag: "patient" },
          { label: "Reschedule kindly", flag: "reschedule" },
          { label: "Suggest a closer spot", flag: "adapt" },
        ],
      },
    ],
    successFlags: ["clear", "patient", "adapt"],
    reflect: {
      lookingBack: [
        "Meeting someone is logistics wearing emotion.",
      ],
      quotes: ["Hang in there.", "I'm downstairs.", "I'll keep you posted."],
      altOutcomes: [
        "Leaving early would have protected your time — and cost the meeting.",
      ],
    },
  },
];

export function objectivesForLocation(locationId: string) {
  return objectives.filter((o) => o.locations.includes(locationId as never));
}
