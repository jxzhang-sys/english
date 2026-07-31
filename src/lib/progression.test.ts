import assert from "node:assert/strict";
import test from "node:test";
import { assembleMission } from "./mission-generator/assemble";
import { createMissionState } from "./mission";
import {
  aggregateLife,
  buildLifeRecord,
  normalizeLifeRecord,
  writeJournal,
} from "./progression";
import type { MemoryPage, MissionProgressionMeta } from "./types";

test("generated mission progression metadata is stable for a seed", () => {
  const first = assembleMission("meta-progression-test");
  const second = assembleMission("meta-progression-test");

  assert.deepEqual(first.mission.progression, second.mission.progression);
  assert.equal(first.mission.progression.cityId.length > 0, true);
  assert.equal(first.mission.progression.atlasNodeId.length > 0, true);
});

test("a completed mission projects a cohesive deterministic life record", () => {
  const episode = assembleMission("life-record-test");
  const state = {
    ...createMissionState(episode.mission),
    flags: ["found", "clear", "calm", "succeeded"],
    decisions: [
      { sceneId: "game-1", label: "Found it", flag: "found" },
      { sceneId: "decide-2", label: "Give a clear answer", flag: "clear" },
    ],
    endingId: "reflect",
    hiddenAchieved: true,
    trait: "Stayed clear",
  };
  const date = new Date("2026-07-31T09:00:00.000Z");
  const record = buildLifeRecord(episode, state, date);

  assert.equal(record.dateISO, date.toISOString());
  assert.equal(record.progression?.cityId, episode.mission.progression.cityId);
  assert.equal(record.journal?.body.includes("I "), true);
  assert.equal(record.personalityEvidence?.length, 3);
  assert.equal((record.snapshot?.caption.length ?? 0) > 0, true);
  assert.deepEqual(
    writeJournal(episode, state, record.progression!.cityName, record.quote),
    record.journal,
  );
});

test("atlas unlocks and personality evidence do not inflate on identical replays", () => {
  const episode = assembleMission("aggregate-test");
  const state = {
    ...createMissionState(episode.mission),
    flags: ["found", "clear", "succeeded"],
    decisions: [{ sceneId: "decide-1", label: "Be clear", flag: "clear" }],
    endingId: "reflect",
  };
  const first = buildLifeRecord(
    episode,
    state,
    new Date("2026-07-30T09:00:00.000Z"),
  );
  const replay = {
    ...first,
    id: `${first.id}-replay`,
    dateISO: "2026-07-31T09:00:00.000Z",
  };
  const life = aggregateLife([replay, first]);
  const curious = life.personalityProfile.find(
    (item) => item.definition.id === "curious-explorer",
  );

  assert.equal(life.unlockedNodeIds.has(first.progression!.atlasNodeId), true);
  assert.equal(curious?.evidenceCount, 1);
  assert.equal(life.memories.length, 2);
});

test("legacy v3 memories normalize into the new life model", () => {
  const legacy: MemoryPage = {
    id: "delayed-flight-old",
    episodeSlug: "delayed-flight",
    title: "Catch your flight",
    location: "Heathrow · Terminal 5",
    dateISO: "2026-07-01T09:00:00.000Z",
    endingTitle: "Looking back…",
    quote: "Hang in there.",
    momentTitles: ["Gate change spotted"],
    languageIds: ["unforeseen"],
    flags: ["calm"],
    checkpointIds: ["find-gate"],
  };
  const normalized = normalizeLifeRecord(legacy);

  assert.equal(normalized.progression?.cityId, "london");
  assert.equal(normalized.progression?.branch, "travel");
  assert.equal(normalized.snapshot?.caption, "Gate change spotted");
});

// Compile-time guard: progression snapshots remain structurally complete.
const _metaShape: MissionProgressionMeta = {
  branch: "daily-life",
  cityId: "london",
  locationId: "coffee-shop",
  situation: "Order coffee",
  difficulty: "Everyday",
  atlasNodeId: "daily-small-ask",
  visual: { symbol: "CUP", accent: "#765", backdrop: "steam" },
};
assert.equal(_metaShape.cityId, "london");
