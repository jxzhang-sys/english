"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { atlasNodes, branchLabels } from "@/data/life-atlas";
import { getAllLanguage, getEpisode } from "@/data/episodes";
import { getCity } from "@/data/libraries";
import { aggregateLife } from "@/lib/progression";
import { loadProgress } from "@/lib/storage";
import type { LanguagePoint, LifeBranch, MemoryPage } from "@/lib/types";
import { LanguagePopup } from "./LanguagePopup";

type LifeMode = "atlas" | "passport" | "memories" | "journal" | "personality" | "world";

const modes: { id: LifeMode; label: string }[] = [
  { id: "atlas", label: "Atlas" },
  { id: "passport", label: "Passport" },
  { id: "memories", label: "Memories" },
  { id: "journal", label: "Journal" },
  { id: "personality", label: "You" },
  { id: "world", label: "World" },
];

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function EmptyPrompt({ children }: { children: React.ReactNode }) {
  return (
    <div className="life-empty">
      <p>{children}</p>
      <Link href="/" className="btn btn-primary">Live a mission</Link>
    </div>
  );
}

export function CollectionView() {
  const [memories, setMemories] = useState<MemoryPage[]>([]);
  const [active, setActive] = useState<LanguagePoint | null>(null);
  const [mode, setMode] = useState<LifeMode>("atlas");
  const [atlasBranch, setAtlasBranch] = useState<LifeBranch>("career");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMemories(loadProgress().memories);
      setLoaded(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const life = useMemo(() => aggregateLife(memories), [memories]);
  const catalog = useMemo(() => getAllLanguage(), []);
  const primaryPersonality = life.personalityProfile.find((item) => item.evidenceCount > 0);

  if (!loaded) return <div className="collection my-life" />;

  return (
    <div className="collection my-life">
      <header className="life-header">
        <p className="growth-kicker">Your life so far</p>
        <h1>I’m building a life.</h1>
        <p>
          {memories.length
            ? `${memories.length} ${memories.length === 1 ? "memory" : "memories"} · ${life.cityGroups.size} ${life.cityGroups.size === 1 ? "city" : "cities"}${primaryPersonality ? ` · ${primaryPersonality.definition.name}` : ""}`
            : "The map is quiet. Your first story is waiting."}
        </p>
      </header>

      <nav className="life-mode-nav" aria-label="Explore your life">
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            data-active={mode === item.id}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {mode === "atlas" ? (
        <section className="life-panel">
          <div className="life-panel-heading">
            <div><span>Life Atlas</span><h2>Paths appear as you live them.</h2></div>
            <strong>{life.unlockedNodeIds.size}/{atlasNodes.length}</strong>
          </div>
          <div className="atlas-branches">
            {(Object.keys(branchLabels) as LifeBranch[]).map((branch) => (
              <button
                key={branch}
                type="button"
                data-active={atlasBranch === branch}
                onClick={() => setAtlasBranch(branch)}
              >
                {branchLabels[branch]}
              </button>
            ))}
          </div>
          <div className="atlas-map">
            <div className="atlas-path" aria-hidden />
            {atlasNodes.filter((node) => node.branch === atlasBranch).map((node) => {
              const unlocked = life.unlockedNodeIds.has(node.id);
              const revealed = life.revealedNodeIds.has(node.id);
              return (
                <div
                  key={node.id}
                  className="atlas-node"
                  data-state={unlocked ? "unlocked" : revealed ? "nearby" : "hidden"}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                >
                  <span>{unlocked ? "◆" : revealed ? "◇" : "?"}</span>
                  <p>{unlocked ? node.title : node.mystery}</p>
                </div>
              );
            })}
          </div>
          {!memories.length ? <EmptyPrompt>The first node unlocks when you finish a mission.</EmptyPrompt> : null}
        </section>
      ) : null}

      {mode === "passport" ? (
        <section className="life-panel passport">
          <div className="life-panel-heading">
            <div><span>Life Passport</span><h2>Proof that you were there.</h2></div>
          </div>
          {life.memories.length ? (
            <div className="passport-grid">
              {life.memories.map((memory, index) => (
                <article key={memory.id} className="passport-stamp" style={{ "--tilt": `${index % 2 ? 2 : -2}deg`, "--stamp": memory.progression!.visual.accent } as CSSProperties}>
                  <div className="passport-mark">{memory.progression!.visual.symbol}</div>
                  <p>{memory.progression!.cityName}</p>
                  <strong>{memory.progression!.situation}</strong>
                  <small>{formatDate(memory.dateISO)} · {memory.progression!.difficulty}</small>
                </article>
              ))}
            </div>
          ) : <EmptyPrompt>Your passport has room for its first stamp.</EmptyPrompt>}
        </section>
      ) : null}

      {mode === "memories" ? (
        <section className="life-panel">
          <div className="life-panel-heading">
            <div><span>Memory Album</span><h2>Not lessons. Things that happened to you.</h2></div>
          </div>
          {life.memories.length ? (
            <div className="memory-grid">
              {life.memories.map((memory) => {
                const episode = getEpisode(memory.episodeSlug);
                const langs = memory.languageIds
                  .map((id) => catalog.find((entry) => entry.point.id === id)?.point ?? episode?.language.find((point) => point.id === id))
                  .filter((point): point is LanguagePoint => !!point);
                return (
                  <article key={memory.id} className="memory-card">
                    <div
                      className="memory-snapshot"
                      data-backdrop={memory.snapshot?.backdrop}
                      style={{ "--memory-accent": memory.snapshot?.accent ?? "#65786e" } as CSSProperties}
                    >
                      <span>{memory.snapshot?.symbol}</span>
                      <p>{memory.snapshot?.caption}</p>
                    </div>
                    <div className="memory-card-body">
                      <div className="album-meta"><span>{formatDate(memory.dateISO)}</span><span>{memory.progression!.cityName}</span></div>
                      <h3>{memory.title}</h3>
                      <blockquote>{memory.quote}</blockquote>
                      {memory.emotionalTakeaway ? <p className="memory-takeaway">{memory.emotionalTakeaway}</p> : null}
                      {langs.length ? (
                        <div className="album-langs">
                          {langs.slice(0, 5).map((point) => (
                            <button key={point.id} type="button" className="growth-lang-chip" onClick={() => setActive(point)}>
                              {point.phrase}
                            </button>
                          ))}
                        </div>
                      ) : null}
                      <Link href={`/episodes/${memory.episodeSlug}`} className="memory-replay">Live it differently →</Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : <EmptyPrompt>Your first collectible memory will appear here.</EmptyPrompt>}
        </section>
      ) : null}

      {mode === "journal" ? (
        <section className="life-panel journal">
          <div className="life-panel-heading">
            <div><span>Daily Journal</span><h2>Your diary writes itself from the choices you made.</h2></div>
          </div>
          {life.memories.some((memory) => memory.journal) ? (
            <div className="journal-list">
              {life.memories.filter((memory) => memory.journal).map((memory) => (
                <article key={memory.id} className="journal-entry">
                  <time>{formatDate(memory.dateISO)} · {memory.progression!.cityName}</time>
                  <h3>{memory.journal!.title}</h3>
                  <p>{memory.journal!.body}</p>
                  <blockquote>“{memory.journal!.closingLine}”</blockquote>
                </article>
              ))}
            </div>
          ) : <EmptyPrompt>Finish a mission and today becomes a page.</EmptyPrompt>}
        </section>
      ) : null}

      {mode === "personality" ? (
        <section className="life-panel personality">
          <div className="life-panel-heading">
            <div><span>Personality</span><h2>No label is permanent. Choices leave clues.</h2></div>
          </div>
          {primaryPersonality ? (
            <div className="personality-list">
              {life.personalityProfile.filter((item) => item.evidenceCount > 0).slice(0, 3).map((item, index) => (
                <article key={item.definition.id} className="personality-card" data-primary={index === 0}>
                  <span>{item.definition.symbol}</span>
                  <div>
                    <p>{index === 0 ? "You’re becoming" : "Also visible"}</p>
                    <h3>{item.definition.name}</h3>
                    <p>{item.definition.description}</p>
                    {item.evidence[0] ? <small>{item.evidence[0].reason}</small> : null}
                  </div>
                </article>
              ))}
            </div>
          ) : <EmptyPrompt>Your personality emerges from decisions, not a quiz.</EmptyPrompt>}
        </section>
      ) : null}

      {mode === "world" ? (
        <section className="life-panel world">
          <div className="life-panel-heading">
            <div><span>World Map</span><h2>Cities become personal when something happens there.</h2></div>
          </div>
          <div className="world-map" aria-label={`${life.cityGroups.size} visited cities`}>
            <svg viewBox="0 0 100 55" role="img" aria-label="Map of your life">
              <path d="M7 14l12-8 13 4 5 8-7 6-3 12-8 7-6-13-8-6zM41 11l13-5 17 5 9 12-8 5-4 18-11 5-8-13-7-8-8-6zM74 38l12-2 10 8-5 8-12-2z" />
            </svg>
            {[...life.cityGroups.entries()].map(([cityId, cityMemories]) => {
              const city = getCity(cityId);
              return (
                <button
                  key={cityId}
                  type="button"
                  className="world-pin"
                  style={{ left: `${city.x}%`, top: `${city.y}%`, "--pin": city.accent } as CSSProperties}
                  title={`${city.name}: ${cityMemories.length} memories`}
                  onClick={() => setMode("passport")}
                >
                  <span>{cityMemories.length}</span>
                  <em>{city.name}</em>
                </button>
              );
            })}
          </div>
          {life.cityGroups.size ? (
            <div className="world-cities">
              {[...life.cityGroups.entries()].map(([cityId, cityMemories]) => {
                const city = getCity(cityId);
                return <p key={cityId}><strong>{city.name}</strong><span>{cityMemories.length} {cityMemories.length === 1 ? "memory" : "memories"} · {city.country}</span></p>;
              })}
            </div>
          ) : <EmptyPrompt>The world fills with the places you have lived through.</EmptyPrompt>}
        </section>
      ) : null}

      <LanguagePopup point={active} onClose={() => setActive(null)} />
    </div>
  );
}
