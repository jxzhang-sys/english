import { pickLanguage } from "@/data/language-bank";
import {
  citiesForLocation,
  charactersForRoles,
  eventsForLocation,
  expressionSituations,
  locations,
  minigameMechanics,
  objectives,
  pickSituationPointIds,
  pickThemePointIds,
  vocabThemes,
  type MissionRecipe,
} from "@/data/libraries";
import { atlasNodeFor, inferLifeBranch } from "@/data/life-atlas";
import type { MissionSpec } from "@/lib/mission";
import type { Scene } from "@/lib/scenes";
import type { Episode } from "@/lib/types";
import { createRng } from "./rng";

function fill(template: string, vars: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? "");
}

/**
 * Combine library elements into a recipe (no scenes yet).
 * Combinatorial space: locations × objectives × events × characters × mechanics.
 */
export function composeRecipe(seed: string): MissionRecipe {
  const rng = createRng(seed);
  const location = rng.pick(locations);
  const city = createRng(`${seed}:city`).pick(citiesForLocation(location.id));
  const locationObjectives = objectives.filter((o) =>
    o.locations.includes(location.id),
  );
  const objective = rng.pick(
    locationObjectives.length ? locationObjectives : objectives,
  );

  const rolePool = location.roles;
  const charDefs = charactersForRoles(rolePool);
  const pickedChars = rng.pickN(charDefs, Math.min(2, Math.max(1, charDefs.length)));
  const characters = pickedChars.map((def) => ({
    def,
    name: rng.pick(def.names),
  }));

  const eventPool = eventsForLocation(location.id);
  const events = rng.pickN(eventPool, rng.chance(0.35) ? 2 : 1);

  const mechanics = rng.pickN(minigameMechanics, 3);

  const vocabThemeIds = rng.pickN(
    [...new Set([...location.themes, ...vocabThemes.map((t) => t.id)])].filter(
      (id) => location.themes.includes(id) || rng.chance(0.2),
    ),
    2,
  );
  const safeVocabThemes = vocabThemeIds.length
    ? vocabThemeIds
    : location.themes.slice(0, 2);

  const expressionSituationIds = rng.pickN(
    location.situations.length
      ? location.situations
      : expressionSituations.map((s) => s.id),
    2,
  );

  const languageIds = [
    ...pickThemePointIds(safeVocabThemes, 8),
    ...pickSituationPointIds(expressionSituationIds),
  ];

  return {
    seed,
    location,
    city,
    objective,
    characters,
    events,
    mechanics,
    vocabThemeIds: safeVocabThemes,
    expressionSituationIds,
    languageIds: [...new Set(languageIds)],
  };
}

function buildLanguage(recipe: MissionRecipe) {
  const preferred = recipe.languageIds.filter((id) => {
    try {
      pickLanguage([id]);
      return true;
    } catch {
      return false;
    }
  });

  const fallback = [
    "fair-enough",
    "keep-you-posted",
    "hang-in-there",
    "reluctant",
    "inconvenience",
    "unforeseen",
    "courtesy",
    "given-that",
    "keep-that-in-mind",
    "better-safe-than-sorry",
  ];

  const ids = [...new Set([...preferred, ...fallback])];
  const vocab = ids.filter((id) => {
    try {
      return pickLanguage([id])[0]?.kind === "vocabulary";
    } catch {
      return false;
    }
  });
  const collo = ids.filter((id) => {
    try {
      return pickLanguage([id])[0]?.kind === "collocation";
    } catch {
      return false;
    }
  });
  const expr = ids.filter((id) => {
    try {
      return pickLanguage([id])[0]?.kind === "expression";
    } catch {
      return false;
    }
  });
  const gram = ids.filter((id) => {
    try {
      return pickLanguage([id])[0]?.kind === "grammar";
    } catch {
      return false;
    }
  });

  const vocabularyIds = [
    vocab[0] ?? "inconvenience",
    vocab[1] ?? "reluctant",
    vocab[2] ?? "unforeseen",
    vocab[3] ?? "courtesy",
    vocab[4] ?? "substantial",
  ] as [string, string, string, string, string];

  const collocationIds = [
    collo[0] ?? "keep-you-posted",
    collo[1] ?? "hang-in-there",
    collo[2] ?? "keep-that-in-mind",
  ] as [string, string, string];

  const expressionIds = [
    expr[0] ?? "fair-enough",
    expr[1] ?? "better-safe-than-sorry",
  ] as [string, string];

  const grammarId = gram[0] ?? "given-that";

  const all = [
    ...vocabularyIds,
    ...collocationIds,
    ...expressionIds,
    grammarId,
  ];

  return {
    language: pickLanguage(all),
    growth: {
      objective: recipe.objective.goal,
      vocabularyIds,
      collocationIds,
      expressionIds,
      grammarId,
      recycleIds: [],
    },
  };
}

/**
 * Assemble a playable Episode from libraries.
 * Structure: Hook → 3 mini-games → decisions (+ event) → consequence → reflect
 */
export function assembleMission(seed: string): Episode {
  const recipe = composeRecipe(seed);
  const rng = createRng(`${seed}:scenes`);
  const { location, city, objective, characters, events, mechanics } = recipe;
  const primary = characters[0]!;
  const secondary = characters[1] ?? primary;
  const event = events[0]!;
  const vars = {
    name: primary.name,
    place: location.name,
    goal: objective.goal,
  };

  const { language, growth } = buildLanguage(recipe);

  const find = rng.pick(location.findPrompts);
  const spot = rng.pick(location.spotDocs);
  const listen = rng.pick(location.listenClips);
  const memory = rng.pick(location.memoryCards);
  const arrange = location.arrangeSets.length
    ? rng.pick(location.arrangeSets)
    : null;

  const decisionA = rng.pick(objective.decisionPrompts);
  const decisionB =
    objective.decisionPrompts.length > 1
      ? rng.pick(objective.decisionPrompts.filter((d) => d !== decisionA))
      : decisionA;

  const scenes: Record<string, Scene> = {};

  scenes.hook = {
    id: "hook",
    ui: "notification",
    app: primary.def.apps[0] === "slack" ? "Slack" : location.name,
    title: objective.title,
    body: `${rng.pick(primary.def.openers)} · ${event.hookBody}`,
    time: "now",
    next: "game-1",
  };

  const pushFind = (id: string, next: string) => {
    scenes[id] = {
      id,
      ui: "find",
      verb: "Find",
      prompt: find.prompt,
      items: find.items.map((item, i) => ({
        id: String(i),
        ...item,
      })),
      onCorrect: {
        label: "Found",
        next,
        flag: "found",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
      onWrong: { label: "Miss", next: id },
    };
  };

  const pushSpot = (id: string, next: string) => {
    scenes[id] = {
      id,
      ui: "spot",
      verb: "Spot",
      prompt: spot.prompt,
      documentTitle: spot.title,
      lines: spot.lines.map((line, i) => ({
        id: String(i),
        ...line,
      })),
      onCorrect: {
        label: "Spotted",
        next,
        flag: "spotted",
        effects: [{ resource: { id: "time", delta: -1 } }],
      },
      onWrong: { label: "Miss", next },
    };
  };

  const pushListen = (id: string, next: string) => {
    scenes[id] = {
      id,
      ui: "listen",
      verb: "Listen",
      source: listen.source,
      heard: listen.heard,
      options: [
        {
          label: "Got it",
          next,
          flag: "listened",
        },
        {
          label: "Move on",
          next,
          flag: "skipped-listen",
          effects: [{ resource: { id: "time", delta: -1 } }],
        },
      ],
    };
  };

  const pushMemory = (id: string, next: string) => {
    const distractors = [memory.value, shuffleDigits(memory.value, rng), "Ask again later"];
    scenes[id] = {
      id,
      ui: "memory",
      verb: "Recall",
      prompt: memory.prompt,
      revealLabel: memory.label,
      revealValue: memory.value,
      options: [
        {
          label: distractors[0]!,
          next,
          flag: "remembered",
        },
        {
          label: distractors[1]!,
          next,
          flag: "forgot",
          effects: [{ resource: { id: "time", delta: -2 } }],
        },
        {
          label: distractors[2]!,
          next,
          flag: "forgot",
          effects: [{ resource: { id: "battery", delta: -2 } }],
        },
      ],
    };
  };

  const pushArrange = (id: string, next: string) => {
    if (!arrange) {
      pushFind(id, next);
      return;
    }
    scenes[id] = {
      id,
      ui: "arrange",
      verb: "Arrange",
      prompt: arrange.prompt,
      items: arrange.items,
      correctOrder: arrange.correctOrder,
      onCorrect: {
        label: "Locked",
        next,
        flag: "arranged",
      },
      onWrong: {
        label: "Off",
        next,
        effects: [{ resource: { id: "time", delta: -2 } }],
      },
    };
  };

  const mechanicFns: Record<string, (id: string, next: string) => void> = {
    find: pushFind,
    spot: pushSpot,
    listen: pushListen,
    memory: pushMemory,
    arrange: pushArrange,
  };

  const chosen = mechanics.slice(0, 3);
  while (chosen.length < 3) {
    chosen.push(rng.pick(minigameMechanics));
  }

  const gameIds = ["game-1", "game-2", "game-3"];
  chosen.forEach((mech, index) => {
    const id = gameIds[index]!;
    const next = index < 2 ? gameIds[index + 1]! : "event-beat";
    const fn = mechanicFns[mech.id] ?? pushFind;
    fn(id, next);
  });

  // Event decision
  if (event.decision) {
    scenes["event-beat"] = {
      id: "event-beat",
      ui: "choice",
      prompt: event.decision.prompt,
      options: event.decision.options.map((opt) => ({
        label: opt.label,
        next: "decide-1",
        flag: opt.flag,
        effects: opt.spend
          ? [{ resource: { id: opt.spend.id, delta: opt.spend.delta } }]
          : undefined,
      })),
    };
  } else {
    scenes["event-beat"] = {
      id: "event-beat",
      ui: "choice",
      prompt: fill("Something shifted at {place}. What do you do?", vars),
      options: [
        { label: "Stay focused on the goal", next: "decide-1", flag: "focused" },
        { label: "Adapt the plan", next: "decide-1", flag: "adapt" },
      ],
    };
  }

  scenes["decide-1"] = {
    id: "decide-1",
    ui: "choice",
    prompt: decisionA.prompt,
    options: decisionA.options.map((opt) => ({
      label: opt.label,
      next: "decide-2",
      flag: opt.flag,
      effects: opt.spend
        ? [{ resource: { id: opt.spend.id, delta: opt.spend.delta } }]
        : undefined,
    })),
  };

  scenes["decide-2"] = {
    id: "decide-2",
    ui: "chat",
    app: primary.def.apps[0] ?? "imessage",
    title: primary.name,
    messages: [
      {
        id: "m1",
        from: "them",
        text: rng.pick(primary.def.openers),
      },
    ],
    replies: decisionB.options.map((opt) => ({
      label: opt.label,
      next: "consequence",
      flag: opt.flag,
      effects: opt.spend
        ? [{ resource: { id: opt.spend.id, delta: opt.spend.delta } }]
        : undefined,
    })),
  };

  scenes.consequence = {
    id: "consequence",
    ui: "choice",
    prompt: `How does this end at ${location.name}?`,
    options: [
      {
        label: "You pull it off",
        next: "reflect",
        flag: "succeeded",
      },
      {
        label: "You scrape through",
        next: "reflect",
        flag: "scraped",
        needsMax: { resource: "time", max: 8 },
      },
      {
        label: "You miss the clean ending",
        next: "reflect",
        flag: "missed",
        needsMax: { resource: "time", max: 3 },
      },
      {
        label: "You close the chapter anyway",
        next: "reflect",
        flag: "closed",
      },
    ],
  };

  const lookingBack = rng.pick(objective.reflect.lookingBack);
  const quote = rng.pick(objective.reflect.quotes);
  const alt = rng.pick(objective.reflect.altOutcomes);

  scenes.reflect = {
    id: "reflect",
    ui: "reflect",
    lookingBack: fill(lookingBack, vars),
    quote,
    expressionLine: quote,
    expressionId: growth.expressionIds[0],
    altOutcome: `${alt} (${secondary.name} might remember this differently.)`,
  };

  const resources = location.resources.map((r) => {
    const bump = event.effects
      .filter((e) => e.id === r.id)
      .reduce((sum, e) => sum + e.delta, 0);
    return { ...r, value: Math.max(0, r.value + bump) };
  });

  const mission: MissionSpec = {
    goal: objective.goal,
    location: `${city.name} · ${location.name}`,
    progression: {
      branch: inferLifeBranch(location.id, objective.id),
      cityId: city.id,
      locationId: location.id,
      situation: objective.title,
      difficulty:
        objective.id === "catch-flight" ||
        objective.id === "find-apartment" ||
        objective.id === "prepare-presentation"
          ? "High stakes"
          : objective.id === "buy-something" || objective.id === "return-package"
            ? "Everyday"
            : "Stretch",
      atlasNodeId: atlasNodeFor(
        inferLifeBranch(location.id, objective.id),
        location.id,
        objective.id,
      ).id,
      visual: {
        symbol: city.symbol,
        accent: location.accent,
        backdrop: city.backdrop,
      },
    },
    resources,
    blueprint: {
      hook: "hook",
      miniGames: gameIds,
      decisions: ["event-beat", "decide-1", "decide-2"],
      consequence: "consequence",
      reflection: "reflect",
    },
    drama: {
      emotion: objective.emotion,
      curiosity: rng.pick(objective.curiosity),
      tension: [...new Set(events.flatMap((e) => e.tension))],
    },
    checkpoints: ["game-1", "event-beat", "decide-1"],
    moments: [
      {
        id: "hook-moment",
        title: `${location.name} opened`,
        detail: event.hookBody,
        languageIds: growth.vocabularyIds.slice(0, 2),
        always: true,
      },
      {
        id: "with-person",
        title: `You dealt with ${primary.name}`,
        detail: `${primary.def.role} · ${rng.pick(primary.def.tones)}`,
        languageIds: growth.expressionIds,
        unlockFlag: "listened",
      },
      {
        id: "event-moment",
        title: event.label,
        detail: event.hookBody,
        languageIds: growth.collocationIds.slice(0, 2),
        always: true,
      },
    ],
    hidden: {
      id: "composed-run",
      revealTitle: "Hidden: Composed under noise",
      revealBody: "You stayed clear with people and didn’t burn the goal for panic.",
      requiresFlags: ["clear", "found"],
      forbidsFlags: ["vent", "missed"],
    },
    traits: {
      calm: "Steady under pressure",
      assertive: "Speaks up early",
      rush: "Moves fast",
      honest: "Says the hard thing",
      succeeded: "Closed the loop",
      scraped: "Made it messy but real",
    },
  };

  const slug = `gen-${seed}`;

  return {
    slug,
    title: `${objective.title} · ${location.name}`,
    teaser: `${objective.teaser} ${event.label}.`,
    durationMinutes: 5,
    setting: mission.location,
    language,
    growth,
    mission,
    startSceneId: "hook",
    scenes,
  };
}

function shuffleDigits(value: string, rng: ReturnType<typeof createRng>) {
  const chars = value.split("");
  if (chars.length < 2) return `${value}?`;
  const i = rng.int(chars.length - 1);
  [chars[i], chars[i + 1]] = [chars[i + 1]!, chars[i]!];
  return chars.join("");
}

/** Estimate unique combinations (order-of-magnitude). */
export function estimateMissionSpace() {
  const loc = locations.length;
  const obj = objectives.length;
  const ev = 10;
  const mechCombos = 5 ** 3;
  const charNames = 3;
  return loc * obj * ev * mechCombos * charNames;
}

export function dailySeed(now = new Date(), salt = 0) {
  const day = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  return `${day}-${salt}`;
}
