import { episodes } from "@/data/episodes";

export type Difficulty = "B1" | "B2" | "C1";

export type EpisodePoster = {
  slug: string;
  title: string;
  location: string;
  durationMinutes: number;
  difficulty: Difficulty;
  mood: string;
  words: [string, string, string];
  /** CSS gradient / image stack */
  cover: string;
  tone: "warm" | "cool" | "night" | "fresh";
};

export type MoodCard = {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  href: string;
  cover: string;
};

export type DiscoveryChip = {
  id: string;
  label: string;
  href: string;
};

export type HomeSection = {
  id: string;
  title: string;
  subtitle?: string;
  episodeSlugs: string[];
};

/** Editorial layer on top of episode content */
export const posters: Record<string, EpisodePoster> = {
  "apartment-london": {
    slug: "apartment-london",
    title: "Viewing an apartment",
    location: "London",
    durationMinutes: 6,
    difficulty: "B2",
    mood: "Quiet resolve",
    words: ["drawback", "substantial", "reluctant"],
    cover:
      "linear-gradient(160deg, rgba(28,36,32,0.35), rgba(20,18,14,0.72)), url(https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=70)",
    tone: "cool",
  },
  "delayed-flight": {
    slug: "delayed-flight",
    title: "A delayed flight",
    location: "Heathrow",
    durationMinutes: 5,
    difficulty: "B2",
    mood: "Patient waiting",
    words: ["prolonged", "unforeseen", "courtesy"],
    cover:
      "linear-gradient(160deg, rgba(20,28,40,0.4), rgba(12,14,18,0.78)), url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=70)",
    tone: "night",
  },
  "design-review": {
    slug: "design-review",
    title: "A difficult design review",
    location: "Office",
    durationMinutes: 6,
    difficulty: "C1",
    mood: "Under pressure",
    words: ["constructive", "trade-off", "rationale"],
    cover:
      "linear-gradient(160deg, rgba(40,32,24,0.35), rgba(18,16,14,0.75)), url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=70)",
    tone: "warm",
  },
};

export function getPoster(slug: string): EpisodePoster | undefined {
  return posters[slug];
}

export function allPosters(): EpisodePoster[] {
  return episodes.map((e) => posters[e.slug]).filter(Boolean) as EpisodePoster[];
}

export function getAtmosphere(now = new Date()) {
  const hour = now.getHours();
  const day = now.getDay(); // 0 Sun
  const weekend = day === 0 || day === 6;

  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 17) greeting = "Good afternoon";

  let minutes = 12;
  let context = "You have about 12 quiet minutes before work.";
  if (weekend) {
    minutes = 20;
    context = "The weekend is open. You have about 20 unhurried minutes.";
  } else if (hour >= 18) {
    minutes = 8;
    context = "The day is winding down. About 8 soft minutes are yours.";
  } else if (hour < 9) {
    minutes = 15;
    context = "You have about 15 quiet minutes before the day begins.";
  }

  return { greeting, context, minutes, weekend, hour };
}

export function getMoodCards(now = new Date()): MoodCard[] {
  const { weekend, hour } = getAtmosphere(now);
  const challengeHref = "/episodes/design-review";
  const travelHref = "/episodes/delayed-flight";
  const slowHref = "/episodes/apartment-london";
  const surpriseHref =
    hour % 3 === 0
      ? travelHref
      : hour % 3 === 1
        ? challengeHref
        : slowHref;

  return [
    {
      id: "slow",
      title: "Slow Morning",
      description: "Relaxed conversations. Cafés. Soft English.",
      duration: weekend ? "6–10 min" : "5–8 min",
      difficulty: "B2",
      href: slowHref,
      cover:
        "linear-gradient(165deg, rgba(40,28,18,0.25), rgba(18,14,10,0.7)), url(https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=70)",
    },
    {
      id: "challenge",
      title: "Challenge Yourself",
      description: "Office. Meetings. Advanced turns of phrase.",
      duration: "6 min",
      difficulty: "B2–C1",
      href: challengeHref,
      cover:
        "linear-gradient(165deg, rgba(24,28,36,0.3), rgba(12,14,18,0.78)), url(https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=70)",
    },
    {
      id: "explore",
      title: "Explore Somewhere New",
      description: "Travel. Airports. Unexpected encounters.",
      duration: "5 min",
      difficulty: "B2",
      href: travelHref,
      cover:
        "linear-gradient(165deg, rgba(20,32,40,0.28), rgba(10,14,18,0.76)), url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=70)",
    },
    {
      id: "surprise",
      title: "Surprise Me",
      description: "A random slice of life. Let curiosity choose.",
      duration: "3–6 min",
      difficulty: "Mixed",
      href: surpriseHref,
      cover:
        "linear-gradient(165deg, rgba(36,24,40,0.25), rgba(14,12,16,0.75)), url(https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=70)",
    },
  ];
}

export function getHomeSections(now = new Date()): HomeSection[] {
  const { weekend, hour } = getAtmosphere(now);
  const all = allPosters().map((p) => p.slug);

  return [
    {
      id: "continue",
      title: "Continue your journey",
      subtitle: "Pick up where life left off",
      episodeSlugs: all,
    },
    {
      id: "picks",
      title: "Today's picks",
      subtitle: weekend
        ? "Slower stories for an open day"
        : hour < 12
          ? "Short moments before the rush"
          : "Chosen for this hour",
      episodeSlugs: weekend
        ? ["apartment-london", "delayed-flight", "design-review"]
        : ["design-review", "apartment-london", "delayed-flight"],
    },
    {
      id: "workplace",
      title: "Because you like workplace stories",
      episodeSlugs: ["design-review", "apartment-london"],
    },
    {
      id: "coffee",
      title: "Coffee moments",
      episodeSlugs: ["apartment-london", "delayed-flight"],
    },
    {
      id: "travel",
      title: "Travel adventures",
      episodeSlugs: ["delayed-flight", "apartment-london"],
    },
    {
      id: "quick",
      title: "Quick 3–6 minute experiences",
      episodeSlugs: all,
    },
    {
      id: "advanced",
      title: "Advanced IELTS vocabulary",
      subtitle: "Hidden inside real situations",
      episodeSlugs: ["design-review", "delayed-flight"],
    },
    {
      id: "editors",
      title: "Editor's choice",
      episodeSlugs: ["apartment-london", "design-review", "delayed-flight"],
    },
  ];
}

export const discoveryChips: DiscoveryChip[] = [
  { id: "coffee", label: "Coffee", href: "/episodes/apartment-london" },
  { id: "city", label: "City life", href: "/episodes/apartment-london" },
  { id: "office", label: "Office", href: "/episodes/design-review" },
  { id: "travel", label: "Travel", href: "/episodes/delayed-flight" },
  { id: "creative", label: "Creative", href: "/episodes/design-review" },
  { id: "quick", label: "Quick", href: "/episodes/delayed-flight" },
  { id: "rain", label: "Rainy day", href: "/episodes/apartment-london" },
  { id: "night", label: "Night", href: "/episodes/delayed-flight" },
];
