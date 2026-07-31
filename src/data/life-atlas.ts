import type { LifeBranch } from "@/lib/types";
import type { LocationId, ObjectiveId } from "./libraries/types";

export type AtlasNodeDef = {
  id: string;
  branch: LifeBranch;
  title: string;
  mystery: string;
  x: number;
  y: number;
  parentId?: string;
  locations?: LocationId[];
  objectives?: ObjectiveId[];
};

export const branchLabels: Record<LifeBranch, string> = {
  career: "Career",
  travel: "Travel",
  relationships: "Relationships",
  "daily-life": "Daily Life",
  "living-abroad": "Living Abroad",
};

export const atlasNodes: AtlasNodeDef[] = [
  { id: "career-first-room", branch: "career", title: "Enter the room", mystery: "A door with your name nearby", x: 15, y: 72, locations: ["office", "coworking"], objectives: ["arrive-on-time"] },
  { id: "career-speak-up", branch: "career", title: "Speak when it matters", mystery: "A conversation waiting for courage", x: 38, y: 48, parentId: "career-first-room", objectives: ["solve-misunderstanding", "finish-meeting"] },
  { id: "career-own-work", branch: "career", title: "Own the work", mystery: "A difficult truth at the table", x: 64, y: 28, parentId: "career-speak-up", objectives: ["prepare-presentation"] },
  { id: "career-trust", branch: "career", title: "Earn the room", mystery: "People begin to rely on you", x: 85, y: 54, parentId: "career-own-work", objectives: ["finish-meeting"] },

  { id: "travel-departure", branch: "travel", title: "Make the departure", mystery: "A board changes without warning", x: 14, y: 66, locations: ["airport", "train-station"], objectives: ["catch-flight", "arrive-on-time"] },
  { id: "travel-detour", branch: "travel", title: "Take the detour", mystery: "The route you did not plan", x: 38, y: 38, parentId: "travel-departure", objectives: ["arrive-on-time"] },
  { id: "travel-stranger", branch: "travel", title: "Trust a stranger", mystery: "Help arrives in an unfamiliar voice", x: 64, y: 24, parentId: "travel-detour", objectives: ["meet-someone"] },
  { id: "travel-arrival", branch: "travel", title: "Arrive changed", mystery: "A city that now remembers you", x: 86, y: 56, parentId: "travel-stranger", objectives: ["book-hotel", "catch-flight"] },

  { id: "relationships-reach", branch: "relationships", title: "Reach out", mystery: "Someone is waiting for an answer", x: 14, y: 70, objectives: ["meet-someone"] },
  { id: "relationships-listen", branch: "relationships", title: "Listen first", mystery: "The part they did not say", x: 38, y: 42, parentId: "relationships-reach", objectives: ["solve-misunderstanding"] },
  { id: "relationships-honest", branch: "relationships", title: "Say the hard thing", mystery: "Honesty changes the room", x: 64, y: 28, parentId: "relationships-listen", objectives: ["solve-misunderstanding"] },
  { id: "relationships-trust", branch: "relationships", title: "Build trust", mystery: "A relationship becomes reliable", x: 85, y: 58, parentId: "relationships-honest", objectives: ["meet-someone"] },

  { id: "daily-small-ask", branch: "daily-life", title: "Make the small ask", mystery: "A counter, a queue, a choice", x: 14, y: 68, locations: ["coffee-shop", "restaurant", "supermarket"], objectives: ["buy-something"] },
  { id: "daily-fix-it", branch: "daily-life", title: "Fix what went wrong", mystery: "The wrong thing can still be repaired", x: 39, y: 42, parentId: "daily-small-ask", objectives: ["return-package", "solve-misunderstanding"] },
  { id: "daily-routine", branch: "daily-life", title: "Find your rhythm", mystery: "A place begins to feel familiar", x: 63, y: 28, parentId: "daily-fix-it", locations: ["gym", "library", "coffee-shop"] },
  { id: "daily-capable", branch: "daily-life", title: "Handle the day", mystery: "Ordinary life, quietly mastered", x: 86, y: 56, parentId: "daily-routine", objectives: ["buy-something", "arrive-on-time"] },

  { id: "abroad-first-key", branch: "living-abroad", title: "Find a key", mystery: "A door in a city not yet yours", x: 14, y: 70, locations: ["apartment", "hotel"], objectives: ["find-apartment", "book-hotel"] },
  { id: "abroad-paperwork", branch: "living-abroad", title: "Read the fine print", mystery: "A detail that changes the deal", x: 38, y: 42, parentId: "abroad-first-key", objectives: ["find-apartment", "return-package"] },
  { id: "abroad-local", branch: "living-abroad", title: "Become a regular", mystery: "Someone starts to recognise you", x: 64, y: 27, parentId: "abroad-paperwork", locations: ["coffee-shop", "gym", "library"] },
  { id: "abroad-home", branch: "living-abroad", title: "Call it home", mystery: "The foreign city becomes personal", x: 86, y: 57, parentId: "abroad-local", objectives: ["find-apartment"] },
];

const travelLocations: LocationId[] = ["airport", "train-station", "hotel"];
const careerLocations: LocationId[] = ["office", "coworking"];

export function inferLifeBranch(
  locationId: LocationId,
  objectiveId: ObjectiveId,
): LifeBranch {
  if (objectiveId === "find-apartment" || objectiveId === "book-hotel") return "living-abroad";
  if (objectiveId === "meet-someone" || objectiveId === "solve-misunderstanding") return "relationships";
  if (travelLocations.includes(locationId) || objectiveId === "catch-flight") return "travel";
  if (careerLocations.includes(locationId) || objectiveId === "prepare-presentation" || objectiveId === "finish-meeting") return "career";
  return "daily-life";
}

export function atlasNodeFor(
  branch: LifeBranch,
  locationId: LocationId,
  objectiveId: ObjectiveId,
) {
  const nodes = atlasNodes.filter((node) => node.branch === branch);
  return (
    nodes.find((node) => node.objectives?.includes(objectiveId)) ??
    nodes.find((node) => node.locations?.includes(locationId)) ??
    nodes[0]!
  );
}
