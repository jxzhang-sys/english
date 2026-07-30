"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAllLanguage, getEpisode } from "@/data/episodes";
import { loadProgress } from "@/lib/storage";
import type { LanguagePoint, MemoryPage } from "@/lib/types";
import { LanguagePopup } from "./LanguagePopup";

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

export function CollectionView() {
  const [memories, setMemories] = useState<MemoryPage[]>([]);
  const [active, setActive] = useState<LanguagePoint | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const progress = loadProgress();
    setMemories(progress.memories);
    setLoaded(true);
  }, []);

  if (!loaded) return <div className="collection" />;

  if (!memories.length) {
    return (
      <div className="collection">
        <div className="page-intro">
          <h1>Memory album</h1>
          <p>
            Finished missions become pages here — places, choices, and the words
            that hitchhiked along.
          </p>
        </div>
        <p className="empty-state">
          Nothing yet. Live a mission today and this album starts writing
          itself.
        </p>
        <Link href="/" className="btn btn-primary">
          Open today
        </Link>
      </div>
    );
  }

  const catalog = getAllLanguage();

  return (
    <div className="collection">
      <div className="page-intro">
        <h1>Memory album</h1>
        <p>The story of how you lived — not a vocabulary list.</p>
      </div>

      <div className="album-list">
        {memories.map((page) => {
          const episode = getEpisode(page.episodeSlug);
          const langs = page.languageIds
            .map(
              (id) =>
                catalog.find((c) => c.point.id === id)?.point ??
                episode?.language.find((p) => p.id === id),
            )
            .filter((p): p is LanguagePoint => !!p)
            .slice(0, 4);

          return (
            <article key={page.id} className="album-page">
              <div className="album-meta">
                <span>{formatDate(page.dateISO)}</span>
                <span>{page.location}</span>
              </div>
              <h2>{page.title}</h2>
              <p className="album-ending">{page.endingTitle}</p>
              <blockquote className="album-quote">{page.quote}</blockquote>
              {page.trait ? (
                <p className="album-trait">{page.trait}</p>
              ) : null}
              {page.hiddenAchieved && page.hiddenReveal ? (
                <p className="album-hidden">{page.hiddenReveal}</p>
              ) : null}
              {page.momentTitles.length ? (
                <ul className="album-moments">
                  {page.momentTitles.slice(0, 3).map((title) => (
                    <li key={title}>{title}</li>
                  ))}
                </ul>
              ) : null}
              {langs.length ? (
                <div className="album-langs">
                  {langs.map((point) => (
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
              <div className="album-actions">
                <Link
                  href={`/episodes/${page.episodeSlug}`}
                  className="btn btn-ghost"
                >
                  Replay mission
                </Link>
                {page.checkpointIds[0] ? (
                  <Link
                    href={`/episodes/${page.episodeSlug}?from=${page.checkpointIds[0]}`}
                    className="btn btn-ghost"
                  >
                    From a decision
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      <LanguagePopup point={active} onClose={() => setActive(null)} />
    </div>
  );
}
