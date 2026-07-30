"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  ArrangeScene,
  FindScene,
  ListenScene,
  MemoryScene,
  ReflectScene,
  SceneHandlers,
  SpotScene,
} from "@/lib/scenes";
import { LangText } from "./LangText";
import { LifeActions } from "./LifeAction";

function VerbChip({ verb }: { verb?: string }) {
  if (!verb) return null;
  return <span className="mini-verb">{verb}</span>;
}

export function FindUI({
  scene,
  handlers,
}: {
  scene: FindScene;
  handlers: SceneHandlers;
}) {
  const [shake, setShake] = useState<string | null>(null);

  return (
    <div className="mini-game mini-find">
      <VerbChip verb={scene.verb ?? "Find"} />
      <p className="mini-prompt">{scene.prompt}</p>
      <div className="mini-find-list">
        {scene.items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="mini-find-row"
            data-shake={shake === item.id || undefined}
            onClick={() => {
              if (item.correct) {
                handlers.onAdvance(scene.onCorrect);
                return;
              }
              setShake(item.id);
              window.setTimeout(() => setShake(null), 280);
            }}
          >
            <strong>
              <LangText
                text={item.primary}
                language={handlers.language}
                languageIds={item.languageIds ?? scene.languageIds}
                onLanguage={handlers.onLanguage}
              />
            </strong>
            {item.secondary ? <span>{item.secondary}</span> : null}
            {item.tertiary ? <em>{item.tertiary}</em> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SpotUI({
  scene,
  handlers,
}: {
  scene: SpotScene;
  handlers: SceneHandlers;
}) {
  const [hint, setHint] = useState(false);

  return (
    <div className="mini-game mini-spot">
      <VerbChip verb={scene.verb ?? "Spot"} />
      <p className="mini-prompt">{scene.prompt}</p>
      <div className="mini-doc">
        <div className="mini-doc-title">{scene.documentTitle}</div>
        {scene.lines.map((line) => (
          <button
            key={line.id}
            type="button"
            className="mini-doc-line"
            onClick={() => {
              if (line.mistake) {
                handlers.onAdvance(scene.onCorrect);
                return;
              }
              setHint(true);
            }}
          >
            <LangText
              text={line.text}
              language={handlers.language}
              languageIds={line.languageIds ?? scene.languageIds}
              onLanguage={handlers.onLanguage}
            />
          </button>
        ))}
      </div>
      <p className="mini-hint">
        {hint
          ? "Not that one — try another line."
          : "Tap the line that doesn’t belong"}
      </p>
    </div>
  );
}

export function ArrangeUI({
  scene,
  handlers,
}: {
  scene: ArrangeScene;
  handlers: SceneHandlers;
}) {
  const [order, setOrder] = useState(() => scene.items.map((i) => i.id));

  useEffect(() => {
    setOrder(scene.items.map((i) => i.id));
  }, [scene.id, scene.items]);

  const byId = useMemo(
    () => Object.fromEntries(scene.items.map((i) => [i.id, i])),
    [scene.items],
  );

  const move = (index: number, dir: -1 | 1) => {
    const next = [...order];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
  };

  return (
    <div className="mini-game mini-arrange">
      <VerbChip verb={scene.verb ?? "Arrange"} />
      <p className="mini-prompt">{scene.prompt}</p>
      <ol className="mini-arrange-list">
        {order.map((id, index) => {
          const item = byId[id];
          return (
            <li key={id} className="mini-arrange-row">
              <span>
                <LangText
                  text={item.text}
                  language={handlers.language}
                  languageIds={item.languageIds ?? scene.languageIds}
                  onLanguage={handlers.onLanguage}
                />
              </span>
              <span className="mini-arrange-controls">
                <button
                  type="button"
                  aria-label="Move up"
                  onClick={() => move(index, -1)}
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label="Move down"
                  onClick={() => move(index, 1)}
                >
                  ↓
                </button>
              </span>
            </li>
          );
        })}
      </ol>
      <button
        type="button"
        className="life-btn life-btn-primary"
        onClick={() => {
          const ok = order.every((id, i) => id === scene.correctOrder[i]);
          handlers.onAdvance(ok ? scene.onCorrect : scene.onWrong);
        }}
      >
        Lock this order
      </button>
    </div>
  );
}

export function ListenUI({
  scene,
  handlers,
}: {
  scene: ListenScene;
  handlers: SceneHandlers;
}) {
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    setPlayed(false);
  }, [scene.id]);

  return (
    <div className="mini-game mini-listen">
      <VerbChip verb={scene.verb ?? "Listen"} />
      <p className="mini-source">{scene.source}</p>
      {!played ? (
        <button
          type="button"
          className="mini-play"
          onClick={() => setPlayed(true)}
        >
          <span className="mini-play-icon" aria-hidden>
            ▶
          </span>
          Play announcement
        </button>
      ) : (
        <>
          <div className="mini-wave" aria-hidden>
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <p className="mini-heard">
            <LangText
              text={scene.heard}
              language={handlers.language}
              languageIds={scene.languageIds}
              onLanguage={handlers.onLanguage}
            />
          </p>
          <LifeActions
            actions={scene.options}
            onAdvance={handlers.onAdvance}
            filterActions={handlers.filterActions}
          />
        </>
      )}
    </div>
  );
}

export function MemoryUI({
  scene,
  handlers,
}: {
  scene: MemoryScene;
  handlers: SceneHandlers;
}) {
  const [phase, setPhase] = useState<"show" | "recall">("show");

  useEffect(() => {
    setPhase("show");
  }, [scene.id]);

  return (
    <div className="mini-game mini-memory">
      <VerbChip verb={scene.verb ?? "Recall"} />
      <p className="mini-prompt">{scene.prompt}</p>
      {phase === "show" ? (
        <>
          <div className="mini-memory-card">
            <span>{scene.revealLabel}</span>
            <strong>{scene.revealValue}</strong>
          </div>
          <button
            type="button"
            className="life-btn life-btn-primary"
            onClick={() => setPhase("recall")}
          >
            Got it · hide the card
          </button>
        </>
      ) : (
        <LifeActions
          actions={scene.options}
          onAdvance={handlers.onAdvance}
          filterActions={handlers.filterActions}
        />
      )}
    </div>
  );
}

export function ReflectUI({
  scene,
  handlers,
}: {
  scene: ReflectScene;
  handlers: SceneHandlers;
}) {
  const expression = scene.expressionId
    ? handlers.language.find((p) => p.id === scene.expressionId)
    : null;

  return (
    <div className="life-reflect">
      <p className="life-reflect-kicker">Looking back…</p>
      <p className="life-reflect-body">{scene.lookingBack}</p>

      <blockquote className="life-reflect-quote">{scene.quote}</blockquote>

      {(expression || scene.expressionLine) && (
        <button
          type="button"
          className="life-reflect-expr"
          onClick={() => expression && handlers.onLanguage(expression)}
        >
          <span>One expression that hitchhiked</span>
          <strong>{expression?.phrase ?? scene.expressionLine}</strong>
        </button>
      )}

      <div className="life-reflect-alt">
        <span>Another possible outcome</span>
        <p>{scene.altOutcome}</p>
      </div>

      <div className="life-actions">
        <button
          type="button"
          className="life-btn life-btn-primary"
          onClick={handlers.onFinish}
        >
          Keep this memory
        </button>
      </div>
    </div>
  );
}
