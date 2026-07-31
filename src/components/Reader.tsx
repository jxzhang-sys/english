"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { SceneRenderer } from "@/components/life/SceneRenderer";
import { LanguagePopup } from "@/components/LanguagePopup";
import { episodeLanguageIds } from "@/data/episodes";
import {
  actionIsAvailable,
  applyAction,
  createMissionState,
  evaluateHidden,
  formatResource,
  pickTrait,
  type MissionState,
} from "@/lib/mission";
import { buildLifeRecord } from "@/lib/progression";
import type { SceneAction, SceneHandlers } from "@/lib/scenes";
import {
  collectEpisodeLanguage,
  collectLanguage,
  loadProgress,
  markEpisodeCompleted,
  saveMemory,
  saveMissionRun,
  setResumeBeat,
} from "@/lib/storage";
import type { Episode, LanguagePoint } from "@/lib/types";

type Props = {
  episode: Episode;
};

function normalizeAction(input: SceneAction | string): SceneAction {
  if (typeof input === "string") {
    return { label: "Continue", next: input };
  }
  return input;
}

export function Reader({ episode }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sceneId, setSceneId] = useState(episode.startSceneId);
  const [active, setActive] = useState<LanguagePoint | null>(null);
  const [ready, setReady] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [state, setState] = useState<MissionState>(() =>
    createMissionState(episode.mission),
  );
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const progress = loadProgress();
      const fromCheckpoint = searchParams.get("from");
      if (
        fromCheckpoint &&
        episode.mission.checkpoints.includes(fromCheckpoint) &&
        episode.scenes[fromCheckpoint]
      ) {
        setSceneId(fromCheckpoint);
        setState(createMissionState(episode.mission));
        setReady(true);
        return;
      }

      const resume = progress.resumeBeatBySlug[episode.slug];
      const saved = progress.lastRunBySlug[episode.slug];
      const resumeScene = resume ? episode.scenes[resume] : undefined;
      if (
        resume &&
        resumeScene &&
        resumeScene.ui !== "ending" &&
        resumeScene.ui !== "reflect"
      ) {
        setSceneId(resume);
        if (saved) {
          setState({
            resources: {
              ...createMissionState(episode.mission).resources,
              ...saved.resources,
            },
            flags: saved.flags,
            momentsUnlocked: saved.momentsUnlocked,
            decisions: saved.decisions,
          });
        }
      }
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [episode, searchParams]);

  useEffect(() => {
    if (!ready) return;
    setResumeBeat(episode.slug, sceneId);
    saveMissionRun(episode.slug, stateRef.current);
  }, [sceneId, episode.slug, ready, state]);

  const scene = episode.scenes[sceneId];
  const hudResources = episode.mission.resources.filter((r) => r.hud);

  const handlers: SceneHandlers = useMemo(
    () => ({
      language: episode.language,
      flags: state.flags,
      filterActions: (actions) =>
        actions.filter((a) => actionIsAvailable(a, stateRef.current)),
      onLanguage: (point) => {
        collectLanguage(point.id, episode.slug);
        setActive(point);
      },
      onAdvance: (input) => {
        const action = normalizeAction(input);
        const nextState = applyAction(stateRef.current, action, sceneId);
        stateRef.current = nextState;
        setState(nextState);
        if (episode.scenes[action.next]) {
          setSceneId(action.next);
          setAnimKey((k) => k + 1);
        }
      },
      onFinish: () => {
        const current = stateRef.current;
        const hiddenAchieved = evaluateHidden(episode.mission, current);
        const trait = pickTrait(episode.mission, current);

        const finalState: MissionState = {
          ...current,
          endingId: sceneId,
          hiddenAchieved,
          trait,
        };

        const memory = buildLifeRecord(episode, finalState);

        collectEpisodeLanguage(episodeLanguageIds(episode), episode.slug);
        saveMissionRun(episode.slug, finalState);
        saveMemory(memory);
        markEpisodeCompleted(episode.slug);
        router.push(`/episodes/${episode.slug}/summary`);
      },
    }),
    [episode, router, sceneId, state.flags],
  );

  if (!ready || !scene) {
    return <div className="reader reader-life" />;
  }

  const hideChrome =
    scene.ui === "lockscreen" ||
    scene.ui === "call" ||
    scene.ui === "notification";

  const isPlay =
    scene.ui === "find" ||
    scene.ui === "spot" ||
    scene.ui === "arrange" ||
    scene.ui === "listen" ||
    scene.ui === "memory" ||
    scene.ui === "choice" ||
    scene.ui === "poll" ||
    scene.ui === "chat" ||
    scene.ui === "figma" ||
    scene.ui === "menu" ||
    scene.ui === "todo";

  const navTitle =
    scene.ui === "reflect"
      ? "Looking back"
      : scene.ui === "ending"
        ? scene.title
        : isPlay
          ? "Your move"
          : episode.mission.goal;

  return (
    <div className="reader reader-life" data-ui={scene.ui}>
      {!hideChrome ? (
        <div className="nav-bar nav-bar-life">
          <Link href="/" className="nav-back" aria-label="Back">
            <svg width="12" height="20" viewBox="0 0 12 20" fill="none">
              <path
                d="M10 2L2 10l8 8"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <span className="nav-title">{navTitle}</span>
          <span className="nav-spacer" />
        </div>
      ) : null}

      {!hideChrome && scene.ui !== "ending" && scene.ui !== "reflect" ? (
        <div className="mission-hud">
          <p className="mission-hud-goal">{episode.mission.goal}</p>
          <div className="mission-hud-resources">
            {hudResources.map((r) => (
              <span key={r.id} className="mission-hud-chip">
                <em>{r.label}</em>
                {formatResource(
                  episode.mission,
                  r.id,
                  state.resources[r.id] ?? r.value,
                )}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      <div className="life-stage" key={`${scene.id}-${animKey}`}>
        <SceneRenderer scene={scene} handlers={handlers} />
      </div>

      <LanguagePopup point={active} onClose={() => setActive(null)} />
    </div>
  );
}
