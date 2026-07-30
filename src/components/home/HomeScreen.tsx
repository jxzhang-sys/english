"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  discoveryChips,
  getAtmosphere,
  getHomeSections,
  getMoodCards,
  getPoster,
  type EpisodePoster,
} from "@/data/home";
import { loadProgress } from "@/lib/storage";
import { EpisodePosterCard, MoodCardView } from "./Cards";

function HorizontalRail({
  title,
  subtitle,
  posters,
}: {
  title: string;
  subtitle?: string;
  posters: EpisodePoster[];
}) {
  const ref = useRef<HTMLDivElement>(null);

  if (!posters.length) return null;

  return (
    <section className="home-section">
      <div className="home-section-head">
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      <div className="home-rail" ref={ref}>
        {posters.map((poster) => (
          <EpisodePosterCard key={`${title}-${poster.slug}`} poster={poster} />
        ))}
      </div>
    </section>
  );
}

export function HomeScreen() {
  const [ready, setReady] = useState(false);
  const [continueSlugs, setContinueSlugs] = useState<string[]>([]);
  const atmosphere = useMemo(() => getAtmosphere(), []);
  const moods = useMemo(() => getMoodCards(), []);
  const sections = useMemo(() => getHomeSections(), []);

  useEffect(() => {
    const progress = loadProgress();
    const resume = Object.keys(progress.resumeBeatBySlug);
    const completed = progress.completedSlugs;
    setContinueSlugs(resume.length ? resume : completed.slice(-2).reverse());
    setReady(true);
  }, []);

  return (
    <div className="home">
      <header className="home-brand">
        <span className="home-brand-mark">Life in English</span>
      </header>

      <section className="home-atmosphere">
        <p className="home-greeting">{atmosphere.greeting}.</p>
        <h1 className="home-question">
          What kind of life do you want to experience today?
        </h1>
        <p className="home-context">{atmosphere.context}</p>
      </section>

      <section className="home-moods">
        {moods.map((mood, index) => (
          <div
            key={mood.id}
            className="home-mood-wrap"
            style={{ animationDelay: `${0.08 * index}s` }}
          >
            <MoodCardView mood={mood} />
          </div>
        ))}
      </section>

      <section className="home-discover">
        <div className="home-section-head">
          <h2>Discover</h2>
          <p>By mood, place, and pace</p>
        </div>
        <div className="home-chips">
          {discoveryChips.map((chip) => (
            <Link key={chip.id} href={chip.href} className="home-chip">
              {chip.label}
            </Link>
          ))}
        </div>
      </section>

      {ready && continueSlugs.length > 0 ? (
        <HorizontalRail
          title="Continue your journey"
          subtitle="Still open on your phone"
          posters={continueSlugs
            .map((slug) => getPoster(slug))
            .filter(Boolean) as EpisodePoster[]}
        />
      ) : null}

      {sections
        .filter((s) => s.id !== "continue")
        .map((section) => (
          <HorizontalRail
            key={section.id}
            title={section.title}
            subtitle={section.subtitle}
            posters={section.episodeSlugs
              .map((slug) => getPoster(slug))
              .filter(Boolean) as EpisodePoster[]}
          />
        ))}

      <section className="home-footer-note">
        <p>
          Browse as long as you like. Starting is optional. Curiosity is
          enough.
        </p>
        <Link href="/lab" className="home-footer-link">
          Interaction Lab
        </Link>
      </section>
    </div>
  );
}
