"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { findLanguage } from "@/data/episodes";
import {
  evaluateHidden,
  resolveMoments,
  type MissionState,
} from "@/lib/mission";
import { normalizeLifeRecord } from "@/lib/progression";
import { loadProgress } from "@/lib/storage";
import type { Episode, LanguagePoint, MemoryPage } from "@/lib/types";
import { LanguagePopup } from "./LanguagePopup";

type Props = {
  episode: Episode;
};

export function TodaysGrowth({ episode }: Props) {
  const [active, setActive] = useState<LanguagePoint | null>(null);
  const [run, setRun] = useState<MissionState | null>(null);
  const [memory, setMemory] = useState<MemoryPage | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const progress = loadProgress();
      const saved = progress.lastRunBySlug[episode.slug];
      if (saved) {
        setRun({
          resources: saved.resources,
          flags: saved.flags,
          momentsUnlocked: saved.momentsUnlocked,
          decisions: saved.decisions,
          endingId: saved.endingId,
          hiddenAchieved: saved.hiddenAchieved,
          trait: saved.trait,
        });
      }
      const latest = progress.memories.find(
        (item) => item.episodeSlug === episode.slug,
      );
      if (latest) setMemory(normalizeLifeRecord(latest));
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [episode.slug]);

  const moments = useMemo(() => {
    if (!run) return episode.mission.moments.filter((m) => m.always);
    return resolveMoments(episode.mission, run);
  }, [episode.mission, run]);

  const hidden = useMemo(() => {
    if (!run) return false;
    return run.hiddenAchieved ?? evaluateHidden(episode.mission, run);
  }, [episode.mission, run]);

  const endingTitle = useMemo(() => {
    if (!run?.endingId) return null;
    const scene = episode.scenes[run.endingId];
    if (scene?.ui === "reflect") return "Looking back…";
    if (scene?.ui === "ending") return scene.title;
    return null;
  }, [episode.scenes, run]);

  if (!ready) return <div className="growth" />;

  return (
    <div className="growth">
      <div className="page-intro growth-intro">
        <p className="growth-kicker">Moments you experienced</p>
        <h1>{endingTitle ?? episode.title}</h1>
        <p>
          {episode.mission.location}. Goal was:{" "}
          <em>{episode.mission.goal}</em>
        </p>
      </div>

      {run?.trait ? (
        <p className="growth-trait">Today you were: {run.trait}</p>
      ) : null}

      {memory?.progression ? (
        <section className="growth-life-change">
          <p className="growth-kicker">Your life changed</p>
          <div className="growth-life-grid">
            <div
              className="growth-stamp"
              style={{ borderColor: memory.progression.visual.accent }}
            >
              <strong>{memory.progression.visual.symbol}</strong>
              <span>{memory.progression.cityName}</span>
              <small>{memory.progression.difficulty}</small>
            </div>
            <div>
              <h2>{memory.snapshot?.caption ?? memory.title}</h2>
              {memory.journal ? <p>{memory.journal.body}</p> : null}
              {memory.personalityEvidence?.[0] ? (
                <small>{memory.personalityEvidence[0].reason}</small>
              ) : null}
            </div>
          </div>
          <Link href="/collection" className="growth-life-link">
            See where this fits in your life →
          </Link>
        </section>
      ) : null}

      {hidden ? (
        <section className="growth-section growth-hidden">
          <h2>{episode.mission.hidden.revealTitle}</h2>
          <p>{episode.mission.hidden.revealBody}</p>
        </section>
      ) : null}

      <section className="growth-section">
        <h2>Moments</h2>
        <div className="growth-list">
          {moments.map((moment) => {
            const points = moment.languageIds
              .map((id) => findLanguage(episode, id))
              .filter((p): p is LanguagePoint => !!p);

            return (
              <article key={moment.id} className="growth-moment">
                <h3>{moment.title}</h3>
                <p>{moment.detail}</p>
                {points.length ? (
                  <div className="growth-moment-langs">
                    {points.map((point) => (
                      <button
                        key={point.id}
                        type="button"
                        className="growth-lang-chip"
                        onClick={() => setActive(point)}
                      >
                        {point.phrase}
                      </button>
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      {episode.mission.checkpoints.length ? (
        <section className="growth-section">
          <h2>What if you chose differently?</h2>
          <p className="growth-note">Replay from a decision that mattered.</p>
          <div className="growth-replay">
            {episode.mission.checkpoints.map((id) => (
              <Link
                key={id}
                href={`/episodes/${episode.slug}?from=${id}`}
                className="btn btn-ghost"
              >
                From {id.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <div className="cta-stack growth-cta">
        <Link href="/" className="btn btn-primary">
          Back to today
        </Link>
        <Link href="/collection" className="btn btn-ghost">
          My life
        </Link>
      </div>

      <LanguagePopup point={active} onClose={() => setActive(null)} />
    </div>
  );
}
