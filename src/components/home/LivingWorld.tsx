"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  livingQuips,
  seedLivingWorld,
  type LiveEventTemplate,
} from "@/data/living-world";
import { dailySeed } from "@/lib/mission-generator";
import { aggregateLife } from "@/lib/progression";
import { loadProgress } from "@/lib/storage";

type Bubble = LiveEventTemplate & {
  id: string;
  href: string;
  remaining: number;
  x: number;
  y: number;
  s: number;
  drift: number;
  status: "in" | "live" | "pop";
};

type Toast = { id: number; text: string; kind: "catch" | "miss" | "fun" };

export function LivingWorld() {
  const router = useRouter();
  const seed = useMemo(() => seedLivingWorld(), []);
  const quips = useMemo(() => livingQuips(), []);

  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [active, setActive] = useState<Bubble | null>(null);
  const [caught, setCaught] = useState(0);
  const [missed, setMissed] = useState(0);
  const [quipIndex, setQuipIndex] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [coffeePokes, setCoffeePokes] = useState(0);
  const [storyLine, setStoryLine] = useState("Your story is waiting.");
  const toastId = useRef(0);

  const pushToast = (text: string, kind: Toast["kind"]) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, text, kind }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 1600);
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const life = aggregateLife(loadProgress().memories);
      const personality = life.personalityProfile.find(
        (item) => item.evidenceCount > 0,
      );
      if (life.memories.length) {
        setStoryLine(
          `${life.memories.length} ${life.memories.length === 1 ? "memory" : "memories"} across ${life.cityGroups.size} ${life.cityGroups.size === 1 ? "city" : "cities"}${personality ? ` · ${personality.definition.name}` : ""}`,
        );
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const timers = seed.map((template) =>
      window.setTimeout(() => {
        setBubbles((prev) => {
          if (prev.some((b) => b.id === template.id)) return prev;
          return [
            ...prev,
            {
              ...template,
              remaining: template.ttl,
              status: "in" as const,
            },
          ].slice(0, 7);
        });
        window.setTimeout(() => {
          setBubbles((prev) =>
            prev.map((b) =>
              b.id === template.id ? { ...b, status: "live" as const } : b,
            ),
          );
        }, 380);
      }, template.delay),
    );

    const quipTimer = window.setInterval(() => {
      setQuipIndex((i) => (i + 1) % quips.length);
    }, 4200);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(quipTimer);
    };
  }, [seed, quips.length]);

  const catchBubble = (bubble: Bubble) => {
    setActive(bubble);
  };

  const commitCatch = (bubble: Bubble, href?: string) => {
    setCaught((c) => c + 1);
    setBubbles((prev) => prev.filter((b) => b.id !== bubble.id));
    setActive(null);
    const next = caught + 1;
    pushToast(
      next === 1
        ? "Caught one."
        : next === 3
          ? "On a roll."
          : next >= 5
            ? "Main character energy."
            : "Nice catch.",
      "catch",
    );
    router.push(href ?? bubble.href);
  };

  const letGo = (bubble: Bubble) => {
    setActive(null);
    setBubbles((prev) => prev.filter((b) => b.id !== bubble.id));
    setMissed((m) => m + 1);
    pushToast("You let it float away.", "miss");
  };

  return (
    <div className="play">
      <div className="play-glow" aria-hidden />
      <div className="play-glow play-glow-2" aria-hidden />

      <header className="play-top">
        <div>
          <p className="play-kicker">Life is live</p>
          <h1 className="play-quip" key={quipIndex}>
            {quips[quipIndex]}
          </h1>
        </div>
        <div className="play-score">
          <span data-good>{caught} opened</span>
          {missed ? <span data-bad>{missed} passed</span> : null}
        </div>
      </header>

      <Link href="/collection" className="play-story">
        <span>My life</span>
        {storyLine}
        <b aria-hidden>→</b>
      </Link>

      <div className="play-field" aria-label="Living moments">
        {bubbles.map((bubble) => {
          return (
            <button
              key={bubble.id}
              type="button"
              className="play-bubble"
              data-status={bubble.status}
              data-kind={bubble.kind}
              style={
                {
                  left: `${bubble.x}%`,
                  top: `${bubble.y}%`,
                  ["--s" as string]: bubble.s,
                  ["--drift" as string]: `${bubble.drift}s`,
                  ["--accent" as string]: bubble.accent,
                } as CSSProperties
              }
              onClick={() => catchBubble(bubble)}
            >
              <span className="play-bubble-ring" />
              <span className="play-bubble-label">{bubble.bubble}</span>
            </button>
          );
        })}

        {bubbles.length === 0 ? (
          <div className="play-empty">
            <div className="play-empty-orb" />
            <p>Moments are spawning…</p>
          </div>
        ) : null}

        {/* Toys */}
        <button
          type="button"
          className="play-toy play-toy-coffee"
          style={{ ["--pokes" as string]: coffeePokes }}
          onClick={() => {
            setCoffeePokes((p) => p + 1);
            pushToast(
              coffeePokes >= 2 ? "Okay okay — café unlocked." : "Steam intensifies.",
              "fun",
            );
            if (coffeePokes >= 2) {
              window.setTimeout(
                () =>
                  router.push(
                    `/episodes/gen-${dailySeed(new Date(), 7)}-cafe`,
                  ),
                500,
              );
            }
          }}
        >
          Cup
        </button>
        <button
          type="button"
          className="play-toy play-toy-plane"
          onClick={() => {
            pushToast("Turbulence personality.", "fun");
            router.push(`/episodes/gen-${dailySeed(new Date(), 8)}-gate`);
          }}
        >
          Flight
        </button>
        <button
          type="button"
          className="play-toy play-toy-rain"
          onClick={() => {
            pushToast("Bring a jacket.", "fun");
            router.push(`/episodes/gen-${dailySeed(new Date(), 9)}-rain`);
          }}
        >
          Rain
        </button>
      </div>

      <p className="play-hint">Tap whatever’s calling you.</p>

      <button
        type="button"
        className="play-menu-btn"
        onClick={() => setMenuOpen(true)}
      >
        More of this life
      </button>

      {active ? (
        <div className="play-sheet">
          <button
            type="button"
            className="play-sheet-bg"
            aria-label="Close"
            onClick={() => setActive(null)}
          />
          <div className="play-sheet-card" data-kind={active.kind}>
            <h2>{active.title}</h2>
            <p>{active.body}</p>

            {(active.kind === "message" || active.kind === "slack") && (
              <div className="play-replies">
                {(active.kind === "slack"
                  ? ["You've got a point.", "Let's take a step back.", "I'm with you."]
                  : ["On my way!", "Fair enough.", "Coming — 8 min."]
                ).map((text) => (
                  <button
                    key={text}
                    type="button"
                    className="play-reply"
                    onClick={() => commitCatch(active)}
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}

            {active.kind === "call" && (
              <div className="play-call">
                <button type="button" onClick={() => letGo(active)}>
                  Nope
                </button>
                <button
                  type="button"
                  className="play-call-yes"
                  onClick={() => commitCatch(active)}
                >
                  Pick up
                </button>
              </div>
            )}

            {active.kind !== "message" &&
              active.kind !== "slack" &&
              active.kind !== "call" && (
                <div className="play-sheet-actions">
                  <button type="button" className="play-ghost" onClick={() => letGo(active)}>
                    Let it go
                  </button>
                  <button
                    type="button"
                    className="play-primary"
                    onClick={() => commitCatch(active)}
                  >
                    {active.cta}
                  </button>
                </div>
              )}
          </div>
        </div>
      ) : null}

      <div className="play-toasts">
        {toasts.map((t) => (
          <div key={t.id} className="play-toast" data-kind={t.kind}>
            {t.text}
          </div>
        ))}
      </div>

      {menuOpen ? (
        <div className="play-menu">
          <button
            type="button"
            className="play-sheet-bg"
            onClick={() => setMenuOpen(false)}
          />
          <div className="play-menu-sheet">
            <p>Elsewhere</p>
            <Link href="/collection" onClick={() => setMenuOpen(false)}>
              My life
            </Link>
            <Link href="/episodes" onClick={() => setMenuOpen(false)}>
              All moments
            </Link>
            <button type="button" onClick={() => setMenuOpen(false)}>
              Back to catching life
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
