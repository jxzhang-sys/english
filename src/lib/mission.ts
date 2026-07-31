import type { MissionBlueprint, MissionDrama } from "./lego";
import type { SceneAction } from "./scenes";
import type { MissionProgressionMeta } from "./types";

export type MissionResource = {
  id: string;
  label: string;
  value: number;
  max?: number;
  unit?: string;
  /** Shown in mission HUD */
  hud?: boolean;
};

export type MissionMomentDef = {
  id: string;
  title: string;
  /** What happened — tied to memory, not a dictionary */
  detail: string;
  languageIds: string[];
  /** Unlocked when this flag is set */
  unlockFlag?: string;
  /** Always shown if mission completed */
  always?: boolean;
};

export type HiddenObjective = {
  id: string;
  revealTitle: string;
  revealBody: string;
  requiresFlags?: string[];
  forbidsFlags?: string[];
  resourceAtLeast?: { id: string; min: number }[];
};

export type MissionSpec = {
  /** The player's objective — not a story title */
  goal: string;
  location: string;
  resources: MissionResource[];
  moments: MissionMomentDef[];
  hidden: HiddenObjective;
  /** Scene IDs where replay can restart */
  checkpoints: string[];
  /** Personality trait labels keyed by flag */
  traits?: Record<string, string>;
  /** Stable metadata used to turn a completion into a life experience */
  progression: MissionProgressionMeta;
  /** LEGO assembly map */
  blueprint: MissionBlueprint;
  /** Emotion + mystery + tension */
  drama: MissionDrama;
};

export type MissionState = {
  resources: Record<string, number>;
  flags: string[];
  momentsUnlocked: string[];
  decisions: { sceneId: string; label: string; flag?: string }[];
  endingId?: string;
  hiddenAchieved?: boolean;
  trait?: string;
};

export type ActionEffect = {
  flag?: string;
  resource?: { id: string; delta: number };
  moment?: string;
};

export function createMissionState(spec: MissionSpec): MissionState {
  const resources: Record<string, number> = {};
  for (const r of spec.resources) resources[r.id] = r.value;
  return {
    resources,
    flags: [],
    momentsUnlocked: [],
    decisions: [],
  };
}

export function actionIsAvailable(
  action: SceneAction,
  state: MissionState,
): boolean {
  if (action.needs) {
    const value = state.resources[action.needs.resource] ?? 0;
    if (value < action.needs.min) return false;
  }
  if (action.needsMax) {
    const value = state.resources[action.needsMax.resource] ?? 0;
    if (value > action.needsMax.max) return false;
  }
  if (action.when) {
    const has = state.flags.includes(action.when.flag);
    if (action.when.equals === false ? has : !has) return false;
  }
  return true;
}

export function applyAction(
  state: MissionState,
  action: SceneAction,
  sceneId: string,
): MissionState {
  const next: MissionState = {
    ...state,
    resources: { ...state.resources },
    flags: [...state.flags],
    momentsUnlocked: [...state.momentsUnlocked],
    decisions: [
      ...state.decisions,
      { sceneId, label: action.label, flag: action.flag },
    ],
  };

  const effects: ActionEffect[] = [
    ...(action.flag ? [{ flag: action.flag }] : []),
    ...(action.effects ?? []),
  ];

  for (const effect of effects) {
    if (effect.flag && !next.flags.includes(effect.flag)) {
      next.flags.push(effect.flag);
    }
    if (effect.resource) {
      const current = next.resources[effect.resource.id] ?? 0;
      next.resources[effect.resource.id] = Math.max(
        0,
        current + effect.resource.delta,
      );
    }
    if (effect.moment && !next.momentsUnlocked.includes(effect.moment)) {
      next.momentsUnlocked.push(effect.moment);
    }
  }

  return next;
}

export function evaluateHidden(
  spec: MissionSpec,
  state: MissionState,
): boolean {
  const h = spec.hidden;
  if (h.requiresFlags) {
    for (const f of h.requiresFlags) {
      if (!state.flags.includes(f)) return false;
    }
  }
  if (h.forbidsFlags) {
    for (const f of h.forbidsFlags) {
      if (state.flags.includes(f)) return false;
    }
  }
  if (h.resourceAtLeast) {
    for (const r of h.resourceAtLeast) {
      if ((state.resources[r.id] ?? 0) < r.min) return false;
    }
  }
  return true;
}

export function resolveMoments(spec: MissionSpec, state: MissionState) {
  return spec.moments.filter((m) => {
    if (m.always) return true;
    if (m.unlockFlag && state.flags.includes(m.unlockFlag)) return true;
    if (state.momentsUnlocked.includes(m.id)) return true;
    return false;
  });
}

export function pickTrait(spec: MissionSpec, state: MissionState): string | undefined {
  if (!spec.traits) return undefined;
  // Last matching decision flag wins — most recent personality signal
  for (let i = state.flags.length - 1; i >= 0; i--) {
    const trait = spec.traits[state.flags[i]];
    if (trait) return trait;
  }
  return undefined;
}

export function formatResource(
  spec: MissionSpec,
  id: string,
  value: number,
): string {
  const def = spec.resources.find((r) => r.id === id);
  if (!def) return String(value);
  if (def.unit === "£") return `£${value}`;
  if (def.unit === "%") return `${value}%`;
  if (def.unit === "min") return `${value} min`;
  return `${value}${def.unit ? ` ${def.unit}` : ""}`;
}
