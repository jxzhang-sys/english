import type { CharacterDef } from "./types";

export const characters: CharacterDef[] = [
  {
    role: "manager",
    names: ["Maya", "Jordan", "Priya Chen", "Alex Rivera"],
    apps: ["slack", "imessage"],
    openers: [
      "Can you join in five?",
      "Quick sync — are you free?",
      "The deck still needs a pass.",
    ],
    tones: ["direct", "polite-pressure"],
  },
  {
    role: "hr",
    names: ["Sam Okonkwo", "Elena Brooks", "Chris Park"],
    apps: ["imessage", "slack"],
    openers: [
      "Forms are due today.",
      "Got a minute about onboarding?",
      "Just checking you received the policy update.",
    ],
    tones: ["formal", "careful"],
  },
  {
    role: "coworker",
    names: ["Jamie", "Taylor", "Morgan", "Riley"],
    apps: ["slack", "imessage"],
    openers: [
      "You seeing this thread?",
      "Coffee run — want anything?",
      "I might've messed up the invite link.",
    ],
    tones: ["casual", "supportive"],
  },
  {
    role: "friend",
    names: ["Alex", "Sam", "Noah", "Ivy"],
    apps: ["imessage", "whatsapp"],
    openers: [
      "You still coming?",
      "I'm downstairs.",
      "Traffic looks rough — leave soon?",
    ],
    tones: ["warm", "impatient-affection"],
  },
  {
    role: "roommate",
    names: ["Kai", "Dana", "Lou"],
    apps: ["imessage", "whatsapp"],
    openers: [
      "Did you take the charger again?",
      "Package at the door.",
      "I'll be late — don't wait up.",
    ],
    tones: ["blunt", "familiar"],
  },
  {
    role: "landlord",
    names: ["Priya", "Mr. Hassan", "Nest Estates"],
    apps: ["imessage"],
    openers: [
      "I'm upstairs for the viewing.",
      "Two other viewings today.",
      "Deposit confirmation still pending.",
    ],
    tones: ["sales", "brisk"],
  },
  {
    role: "barista",
    names: ["Leo", "Mina", "Chris"],
    apps: ["imessage"],
    openers: [
      "Name for the order?",
      "Flat white for…?",
      "We're out of oat — is almond okay?",
    ],
    tones: ["busy-friendly"],
  },
  {
    role: "waiter",
    names: ["Sofia", "Ben", "Aya"],
    apps: ["imessage"],
    openers: [
      "Ready to order?",
      "Sorry — that was the wrong plate.",
      "Kitchen's slammed; ten more minutes?",
    ],
    tones: ["service", "apologetic"],
  },
  {
    role: "receptionist",
    names: ["Front Desk", "Amelia", "Tom"],
    apps: ["imessage"],
    openers: [
      "Checking in under which name?",
      "Your booking reference, please.",
      "Lift's out on floors 4–7.",
    ],
    tones: ["neutral", "procedural"],
  },
  {
    role: "stranger",
    names: ["14C", "Someone in line", "A neighbor"],
    apps: ["imessage"],
    openers: [
      "Is this the queue for B17?",
      "You dropped this.",
      "Do you know if the lift works?",
    ],
    tones: ["curious", "helpful"],
  },
  {
    role: "customer",
    names: ["A guest", "Table 4", "Walk-in"],
    apps: ["imessage"],
    openers: [
      "I think this is the wrong order.",
      "Can I change that to takeaway?",
      "Is there a wait?",
    ],
    tones: ["demanding", "polite"],
  },
];

export function charactersForRoles(roles: CharacterDef["role"][]) {
  return characters.filter((c) => roles.includes(c.role));
}
