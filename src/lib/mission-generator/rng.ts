/** Deterministic PRNG for mission generation (mulberry32). */

export function hashSeed(input: string): number {
  let h = 1779033703 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    h = Math.imul(h ^ input.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return (h >>> 0) || 1;
}

export type Rng = {
  next: () => number;
  int: (max: number) => number;
  pick: <T>(items: readonly T[]) => T;
  pickN: <T>(items: readonly T[], n: number) => T[];
  chance: (p: number) => boolean;
  shuffle: <T>(items: readonly T[]) => T[];
};

export function createRng(seed: string | number): Rng {
  let state =
    typeof seed === "number" ? seed >>> 0 : hashSeed(String(seed));

  const next = () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const int = (max: number) => Math.floor(next() * max);

  const pick = <T,>(items: readonly T[]) => {
    if (!items.length) throw new Error("RNG pick on empty list");
    return items[int(items.length)]!;
  };

  const shuffle = <T,>(items: readonly T[]) => {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = int(i + 1);
      [arr[i], arr[j]] = [arr[j]!, arr[i]!];
    }
    return arr;
  };

  const pickN = <T,>(items: readonly T[], n: number) =>
    shuffle(items).slice(0, Math.min(n, items.length));

  const chance = (p: number) => next() < p;

  return { next, int, pick, pickN, chance, shuffle };
}
