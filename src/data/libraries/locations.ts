import type { LocationDef } from "./types";

const baseResources = (
  time: number,
  money: number,
  battery = 40,
): LocationDef["resources"] => [
  { id: "time", label: "Time", value: time, unit: "min", hud: true },
  { id: "money", label: "Cash", value: money, unit: "£", hud: true },
  { id: "battery", label: "Battery", value: battery, unit: "%", hud: true },
];

export const locations: LocationDef[] = [
  {
    id: "airport",
    name: "Airport",
    setting: "Terminal · departures",
    accent: "#3d5f8a",
    roles: ["stranger", "receptionist", "friend"],
    objectives: ["catch-flight", "arrive-on-time", "meet-someone"],
    events: ["delay", "dead-battery", "queue-too-long", "lost-wallet"],
    themes: ["travel", "disruption"],
    situations: ["travel", "polite-requests"],
    resources: baseResources(28, 45, 22),
    findPrompts: [
      {
        prompt: "Find your flight on the board.",
        items: [
          { primary: "BA092", secondary: "JFK · A3", tertiary: "Boarding" },
          { primary: "BA147", secondary: "AMS · B17", tertiary: "DELAY", correct: true },
          { primary: "KL1008", secondary: "AMS · B9", tertiary: "On time" },
          { primary: "BA204", secondary: "CDG · C2", tertiary: "Gate change" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Boarding pass",
        prompt: "Tap the outdated detail.",
        lines: [
          { text: "Passenger · YOU" },
          { text: "Flight BA147 · LHR → AMS" },
          { text: "Gate B12 · Seat 14A", mistake: true },
          { text: "Status · DELAYED" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Terminal PA",
        heard: "British Air 147 to Amsterdam — prolonged delay. Gate is now B17.",
      },
    ],
    memoryCards: [
      { label: "PNR", value: "H4K9M2", prompt: "Desk will ask. Remember your booking code." },
    ],
    arrangeSets: [
      {
        prompt: "Order what you do first.",
        items: [
          { id: "board", text: "Check the board" },
          { id: "desk", text: "Ask about compensation" },
          { id: "coffee", text: "Get coffee" },
          { id: "work", text: "Message work" },
        ],
        correctOrder: ["board", "desk", "work", "coffee"],
      },
    ],
  },
  {
    id: "office",
    name: "Office",
    setting: "Floor 3 · weekday",
    accent: "#c45c4a",
    roles: ["manager", "coworker", "hr"],
    objectives: ["finish-meeting", "prepare-presentation", "arrive-on-time", "solve-misunderstanding"],
    events: ["schedule-change", "elevator-broken", "dead-battery", "delay"],
    themes: ["work", "feedback"],
    situations: ["meetings", "feedback"],
    resources: [
      ...baseResources(18, 30, 55),
      { id: "credibility", label: "Room trust", value: 70, unit: "%", hud: true },
    ],
    findPrompts: [
      {
        prompt: "Find today’s meeting room.",
        items: [
          { primary: "Room 1", secondary: "Interview" },
          { primary: "Room 2", secondary: "Quiet pods" },
          { primary: "Room 3", secondary: "Design review", correct: true },
          { primary: "Room 5", secondary: "Overflow" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Agenda draft",
        prompt: "Tap the item that doesn’t belong.",
        lines: [
          { text: "1. Goals" },
          { text: "2. Risks" },
          { text: "3. Who brought snacks", mistake: true },
          { text: "4. Next steps" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Slack huddle",
        heard: "What's the rationale behind shipping permissions before value?",
      },
    ],
    memoryCards: [
      { label: "Wi-Fi guest", value: "Studio-Guest!", prompt: "Visitor Wi-Fi — remember it." },
    ],
    arrangeSets: [
      {
        prompt: "Prioritise the review.",
        items: [
          { id: "value", text: "Value moment" },
          { id: "data", text: "Data path" },
          { id: "copy", text: "Button copy" },
          { id: "snack", text: "Snacks" },
        ],
        correctOrder: ["value", "data", "copy", "snack"],
      },
    ],
  },
  {
    id: "coffee-shop",
    name: "Coffee Shop",
    setting: "High street café",
    accent: "#a67c52",
    roles: ["barista", "friend", "coworker", "stranger"],
    objectives: ["buy-something", "meet-someone", "arrive-on-time"],
    events: ["wrong-order", "queue-too-long", "card-declined", "dead-battery"],
    themes: ["everyday", "service"],
    situations: ["ordering", "small-talk"],
    resources: baseResources(15, 22, 35),
    findPrompts: [
      {
        prompt: "Find your name on the cup shelf.",
        items: [
          { primary: "JAMIE", secondary: "Oat latte" },
          { primary: "YOU", secondary: "Flat white", correct: true },
          { primary: "SAM", secondary: "Americano" },
          { primary: "AYA", secondary: "Matcha" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Order ticket",
        prompt: "Tap what’s wrong.",
        lines: [
          { text: "Flat white · regular" },
          { text: "Extra shot" },
          { text: "Name: YOUR FRIEND", mistake: true },
          { text: "Takeaway" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Barista",
        heard: "Sorry — we’re out of oat. Almond okay, or hold off a minute?",
      },
    ],
    memoryCards: [
      { label: "Table", value: "Window 4", prompt: "Where you’re meeting — remember the table." },
    ],
    arrangeSets: [
      {
        prompt: "Order of a sensible café visit.",
        items: [
          { id: "queue", text: "Join the queue" },
          { id: "order", text: "Order" },
          { id: "pay", text: "Pay" },
          { id: "wait", text: "Wait for name" },
        ],
        correctOrder: ["queue", "order", "pay", "wait"],
      },
    ],
  },
  {
    id: "supermarket",
    name: "Supermarket",
    setting: "Evening shop",
    accent: "#2f6f5e",
    roles: ["stranger", "customer", "friend"],
    objectives: ["buy-something", "return-package"],
    events: ["card-declined", "queue-too-long", "lost-wallet", "dead-battery"],
    themes: ["everyday", "money"],
    situations: ["shopping", "problems"],
    resources: baseResources(20, 40, 48),
    findPrompts: [
      {
        prompt: "Find the self-checkout that actually works.",
        items: [
          { primary: "Till 1", secondary: "Card only · ERROR" },
          { primary: "Till 3", secondary: "Open", correct: true },
          { primary: "Till 4", secondary: "Assistance needed" },
          { primary: "Till 7", secondary: "Closed" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Receipt",
        prompt: "Tap the item you didn’t buy.",
        lines: [
          { text: "Oat milk · £1.80" },
          { text: "Sourdough · £2.40" },
          { text: "Mystery energy drink · £2.10", mistake: true },
          { text: "Total · £6.30" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Tannoy",
        heard: "Customer announcement — clean-up on aisle four. Self-checkouts are open.",
      },
    ],
    memoryCards: [
      { label: "Loyalty", value: "884201", prompt: "Loyalty number — you’ll need it at pay." },
    ],
    arrangeSets: [
      {
        prompt: "Bag order for a quick shop.",
        items: [
          { id: "list", text: "Check list" },
          { id: "aisle", text: "Grab items" },
          { id: "pay", text: "Pay" },
          { id: "bag", text: "Bag" },
        ],
        correctOrder: ["list", "aisle", "pay", "bag"],
      },
    ],
  },
  {
    id: "hotel",
    name: "Hotel",
    setting: "Lobby · check-in",
    accent: "#5c7a6e",
    roles: ["receptionist", "stranger", "friend"],
    objectives: ["book-hotel", "arrive-on-time", "meet-someone"],
    events: ["wrong-address", "elevator-broken", "card-declined", "schedule-change"],
    themes: ["travel", "service"],
    situations: ["travel", "polite-requests"],
    resources: baseResources(25, 80, 40),
    findPrompts: [
      {
        prompt: "Find your surname on the arrivals screen.",
        items: [
          { primary: "CHEN", secondary: "Room 412" },
          { primary: "YOU", secondary: "Room 508", correct: true },
          { primary: "PATEL", secondary: "Room 221" },
          { primary: "NG", secondary: "Waiting list" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Booking email",
        prompt: "Tap the mismatch.",
        lines: [
          { text: "Guest · You" },
          { text: "Nights · 2" },
          { text: "Check-in · yesterday", mistake: true },
          { text: "Rate · prepaid" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Reception",
        heard: "Lift’s out on floors four to seven. Stairs or wait — your call.",
      },
    ],
    memoryCards: [
      { label: "Room", value: "508", prompt: "Room number — don’t lose it." },
    ],
    arrangeSets: [
      {
        prompt: "Sensible check-in order.",
        items: [
          { id: "id", text: "Show ID" },
          { id: "key", text: "Get key" },
          { id: "wifi", text: "Ask Wi-Fi" },
          { id: "bags", text: "Take bags up" },
        ],
        correctOrder: ["id", "key", "wifi", "bags"],
      },
    ],
  },
  {
    id: "train-station",
    name: "Train Station",
    setting: "Main concourse",
    accent: "#3a5648",
    roles: ["stranger", "friend", "receptionist"],
    objectives: ["arrive-on-time", "meet-someone", "catch-flight"],
    events: ["delay", "queue-too-long", "dead-battery", "lost-wallet"],
    themes: ["travel", "disruption"],
    situations: ["travel", "problems"],
    resources: baseResources(16, 35, 30),
    findPrompts: [
      {
        prompt: "Find the correct platform.",
        items: [
          { primary: "Plat 2", secondary: "Brighton · On time" },
          { primary: "Plat 5", secondary: "Cambridge · DELAY", correct: true },
          { primary: "Plat 7", secondary: "Cancelled" },
          { primary: "Plat 9", secondary: "Fast · Full" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Ticket",
        prompt: "Tap what’s wrong for today’s trip.",
        lines: [
          { text: "Off-peak return" },
          { text: "Valid: tomorrow", mistake: true },
          { text: "Route: via London" },
          { text: "Seat: unreserved" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Station PA",
        heard: "The 14:10 to Cambridge is delayed by eighteen minutes. Platform five.",
      },
    ],
    memoryCards: [
      { label: "Coach", value: "B12", prompt: "Reserved coach — remember it." },
    ],
    arrangeSets: [
      {
        prompt: "Beat a delay without panicking.",
        items: [
          { id: "board", text: "Check boards" },
          { id: "platform", text: "Find platform" },
          { id: "message", text: "Message who waits" },
          { id: "seat", text: "Find seat" },
        ],
        correctOrder: ["board", "platform", "message", "seat"],
      },
    ],
  },
  {
    id: "library",
    name: "Library",
    setting: "Quiet floor",
    accent: "#4a3f6b",
    roles: ["stranger", "friend", "coworker"],
    objectives: ["prepare-presentation", "meet-someone", "arrive-on-time"],
    events: ["dead-battery", "wrong-address", "schedule-change"],
    themes: ["study", "work"],
    situations: ["polite-requests", "focus"],
    resources: baseResources(40, 15, 60),
    findPrompts: [
      {
        prompt: "Find the bookable study room.",
        items: [
          { primary: "A1", secondary: "Occupied" },
          { primary: "B3", secondary: "Free · 2h", correct: true },
          { primary: "C2", secondary: "Silent only" },
          { primary: "D4", secondary: "Maintenance" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Booking slip",
        prompt: "Tap the error.",
        lines: [
          { text: "Room B3" },
          { text: "Today · 14:00–16:00" },
          { text: "Name: someone else", mistake: true },
          { text: "Laptops allowed" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Whisper",
        heard: "They’re freeing B3 in five — hang in there if you can wait.",
      },
    ],
    memoryCards: [
      { label: "PIN", value: "3910", prompt: "Locker PIN — you’ll need it later." },
    ],
    arrangeSets: [
      {
        prompt: "Prep order before a presentation.",
        items: [
          { id: "outline", text: "Outline" },
          { id: "slides", text: "Slides" },
          { id: "rehearse", text: "Rehearse" },
          { id: "export", text: "Export PDF" },
        ],
        correctOrder: ["outline", "slides", "rehearse", "export"],
      },
    ],
  },
  {
    id: "gym",
    name: "Gym",
    setting: "Evening session",
    accent: "#2ecc71",
    roles: ["stranger", "friend", "receptionist"],
    objectives: ["arrive-on-time", "meet-someone"],
    events: ["elevator-broken", "dead-battery", "heavy-rain", "lost-wallet"],
    themes: ["everyday", "health"],
    situations: ["small-talk", "problems"],
    resources: baseResources(22, 20, 45),
    findPrompts: [
      {
        prompt: "Find the class studio.",
        items: [
          { primary: "Studio A", secondary: "Yoga" },
          { primary: "Studio B", secondary: "HIIT · now", correct: true },
          { primary: "Studio C", secondary: "Closed" },
          { primary: "Spin", secondary: "Full" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Class booking",
        prompt: "Tap the conflict.",
        lines: [
          { text: "HIIT · Studio B" },
          { text: "Starts in 4 min" },
          { text: "You’ve already checked into Spin", mistake: true },
          { text: "Towel required" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Front desk",
        heard: "Studio B is running four minutes late. Lockers are by the stairs.",
      },
    ],
    memoryCards: [
      { label: "Locker", value: "214", prompt: "Locker number — don’t forget." },
    ],
    arrangeSets: [
      {
        prompt: "Sensible gym arrival.",
        items: [
          { id: "in", text: "Check in" },
          { id: "locker", text: "Locker" },
          { id: "water", text: "Water" },
          { id: "class", text: "Class" },
        ],
        correctOrder: ["in", "locker", "water", "class"],
      },
    ],
  },
  {
    id: "apartment",
    name: "Apartment",
    setting: "Viewing day",
    accent: "#3a5648",
    roles: ["landlord", "friend", "roommate", "stranger"],
    objectives: ["find-apartment", "meet-someone", "arrive-on-time"],
    events: ["heavy-rain", "wrong-address", "elevator-broken", "dead-battery"],
    themes: ["housing", "negotiation"],
    situations: ["negotiation", "problems"],
    resources: [
      ...baseResources(22, 120, 40),
      { id: "trust", label: "Trust", value: 60, unit: "%", hud: true },
    ],
    findPrompts: [
      {
        prompt: "Find Flat 4B on the buzzer.",
        items: [
          { primary: "3A", secondary: "Chen" },
          { primary: "4B", secondary: "Viewing", correct: true },
          { primary: "4C", secondary: "Patel" },
          { primary: "5B", secondary: "Ng" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Listing",
        prompt: "Tap what feels off.",
        lines: [
          { text: "Bright living room" },
          { text: "Described as spacious throughout", mistake: true },
          { text: "Second-floor walk-up" },
          { text: "Available 1 August" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Landlord · voice note",
        heard: "I'm upstairs early. Keep me posted if rain slows you.",
      },
    ],
    memoryCards: [
      { label: "Gate", value: "4B#1902", prompt: "Entry code — in case battery dies." },
    ],
    arrangeSets: [
      {
        prompt: "What to check first in a viewing.",
        items: [
          { id: "light", text: "Light & windows" },
          { id: "water", text: "Water pressure" },
          { id: "noise", text: "Noise" },
          { id: "contract", text: "Contract questions" },
        ],
        correctOrder: ["light", "water", "noise", "contract"],
      },
    ],
  },
  {
    id: "restaurant",
    name: "Restaurant",
    setting: "Dinner service",
    accent: "#a67c52",
    roles: ["waiter", "friend", "customer", "stranger"],
    objectives: ["meet-someone", "buy-something", "solve-misunderstanding"],
    events: ["wrong-order", "card-declined", "queue-too-long", "schedule-change"],
    themes: ["service", "social"],
    situations: ["ordering", "problems", "small-talk"],
    resources: baseResources(30, 55, 50),
    findPrompts: [
      {
        prompt: "Find your booking name.",
        items: [
          { primary: "Chen · 2", secondary: "19:00" },
          { primary: "You · 2", secondary: "19:30", correct: true },
          { primary: "Walk-in", secondary: "Bar" },
          { primary: "Patel · 4", secondary: "20:00" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Bill",
        prompt: "Tap the line that shouldn’t be there.",
        lines: [
          { text: "Two mains" },
          { text: "One dessert" },
          { text: "Bottle of wine you didn’t order", mistake: true },
          { text: "Service 12.5%" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Waiter",
        heard: "Sorry — that was meant for table four. Kitchen can remake it in eight.",
      },
    ],
    memoryCards: [
      { label: "Allergy", value: "No nuts", prompt: "Allergy note — say it clearly." },
    ],
    arrangeSets: [
      {
        prompt: "A calm dinner flow.",
        items: [
          { id: "sit", text: "Sit" },
          { id: "order", text: "Order" },
          { id: "eat", text: "Eat" },
          { id: "pay", text: "Pay" },
        ],
        correctOrder: ["sit", "order", "eat", "pay"],
      },
    ],
  },
  {
    id: "coworking",
    name: "Coworking Space",
    setting: "Hot desk afternoon",
    accent: "#4a3f6b",
    roles: ["coworker", "receptionist", "stranger", "manager"],
    objectives: ["prepare-presentation", "finish-meeting", "meet-someone", "arrive-on-time"],
    events: ["dead-battery", "schedule-change", "elevator-broken", "wrong-address"],
    themes: ["work", "focus"],
    situations: ["meetings", "polite-requests"],
    resources: [
      ...baseResources(35, 25, 42),
      { id: "credibility", label: "Focus", value: 65, unit: "%", hud: true },
    ],
    findPrompts: [
      {
        prompt: "Find a free booth.",
        items: [
          { primary: "Booth 1", secondary: "Occupied" },
          { primary: "Booth 4", secondary: "Free · 1h", correct: true },
          { primary: "Booth 6", secondary: "Reserved" },
          { primary: "Lounge", secondary: "Noisy" },
        ],
      },
    ],
    spotDocs: [
      {
        title: "Calendar invite",
        prompt: "Tap the mistake.",
        lines: [
          { text: "Client sync" },
          { text: "Booth 4" },
          { text: "Time zone: PST", mistake: true },
          { text: "Link attached" },
        ],
      },
    ],
    listenClips: [
      {
        source: "Community host",
        heard: "Phone booths are first-come. Printer’s on floor two if you need it.",
      },
    ],
    memoryCards: [
      { label: "Door code", value: "7244", prompt: "After-hours door code." },
    ],
    arrangeSets: [
      {
        prompt: "Before a client call.",
        items: [
          { id: "booth", text: "Claim booth" },
          { id: "link", text: "Test link" },
          { id: "notes", text: "Open notes" },
          { id: "join", text: "Join early" },
        ],
        correctOrder: ["booth", "link", "notes", "join"],
      },
    ],
  },
];

export function getLocation(id: string) {
  return locations.find((l) => l.id === id);
}
