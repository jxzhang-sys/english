"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { episodes } from "@/data/episodes";
import {
  dailySeed,
  estimateMissionSpace,
} from "@/lib/mission-generator";
import { loadProgress } from "@/lib/storage";

export function EpisodeList() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [resume, setResume] = useState<Record<string, string>>({});
  const space = useMemo(() => estimateMissionSpace(), []);
  const freshSeed = useMemo(
    () => `gen-${dailySeed(new Date(), Date.now() % 100)}-shuffle`,
    [],
  );

  useEffect(() => {
    const progress = loadProgress();
    setCompleted(progress.completedSlugs);
    setResume(progress.resumeBeatBySlug);
  }, []);

  return (
    <div className="episode-list">
      <div className="episode-row episode-row-gen">
        <div className="episode-meta">
          <span>Mission generator</span>
          <span>~{space.toLocaleString()} combos</span>
        </div>
        <h2 className="episode-title">Assemble a new life</h2>
        <p className="episode-teaser">
          Locations × characters × objectives × events × mechanics. Not a fixed
          lesson list.
        </p>
        <Link href={`/episodes/${freshSeed}`} className="episode-status">
          Generate
        </Link>
      </div>

      <p className="episode-section-label">Reference missions</p>

      {episodes.map((episode) => {
        const done = completed.includes(episode.slug);
        const inProgress = !done && !!resume[episode.slug];
        return (
          <Link
            key={episode.slug}
            href={`/episodes/${episode.slug}`}
            className="episode-row"
          >
            <div className="episode-meta">
              <span>{episode.setting}</span>
              <span>{episode.durationMinutes} min</span>
            </div>
            <h2 className="episode-title">{episode.title}</h2>
            <p className="episode-teaser">{episode.teaser}</p>
            <div className="episode-status">
              {done ? "Lived" : inProgress ? "Continue" : "Open"}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
