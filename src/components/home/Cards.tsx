"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { EpisodePoster, MoodCard } from "@/data/home";

export function MoodCardView({ mood }: { mood: MoodCard }) {
  return (
    <Link href={mood.href} className="home-mood">
      <div
        className="home-mood-bg"
        style={{ backgroundImage: mood.cover }}
        aria-hidden
      />
      <div className="home-mood-overlay" />
      <div className="home-mood-content">
        <h2>{mood.title}</h2>
        <p>{mood.description}</p>
        <div className="home-mood-meta">
          <span>{mood.duration}</span>
          <span>{mood.difficulty}</span>
        </div>
      </div>
    </Link>
  );
}

export function EpisodePosterCard({ poster }: { poster: EpisodePoster }) {
  const timer = useRef<number | null>(null);
  const [preview, setPreview] = useState(false);

  const clear = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
  };

  const start = () => {
    clear();
    timer.current = window.setTimeout(() => setPreview(true), 420);
  };

  const end = () => {
    clear();
    setPreview(false);
  };

  return (
    <Link
      href={`/episodes/${poster.slug}`}
      className="home-poster"
      data-preview={preview || undefined}
      onPointerDown={start}
      onPointerUp={end}
      onPointerLeave={end}
      onPointerCancel={end}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div
        className="home-poster-cover"
        style={{ backgroundImage: poster.cover }}
        aria-hidden
      />
      <div className="home-poster-body">
        <div className="home-poster-meta">
          <span>{poster.location}</span>
          <span>{poster.durationMinutes} min</span>
          <span>{poster.difficulty}</span>
        </div>
        <h3>{poster.title}</h3>
        <p className="home-poster-mood">{poster.mood}</p>
        <div className="home-poster-words">
          <span className="home-poster-words-label">Today&apos;s words</span>
          <div>
            {poster.words.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
        </div>
      </div>
      {preview ? (
        <div className="home-poster-preview">
          Hold to preview · release to open
        </div>
      ) : null}
    </Link>
  );
}
