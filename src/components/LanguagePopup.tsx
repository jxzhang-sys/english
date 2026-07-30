"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { LanguageKind, LanguagePoint } from "@/lib/types";

type Props = {
  point: LanguagePoint | null;
  onClose: () => void;
};

const kindLabel: Record<LanguageKind, string> = {
  vocabulary: "Vocabulary",
  collocation: "Collocation",
  expression: "Expression",
  grammar: "Pattern",
};

export function LanguagePopup({ point, onClose }: Props) {
  const [mount, setMount] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setMount(document.getElementById("phone-screen"));
  }, []);

  useEffect(() => {
    if (!point) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [point, onClose]);

  if (!point || !mount) return null;

  return createPortal(
    <>
      <button
        type="button"
        className="popup-backdrop"
        aria-label="Close"
        onClick={onClose}
      />
      <aside
        className="popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lang-title"
      >
        <div className="popup-grab" />
        <button
          type="button"
          className="popup-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <div className="level-row">
          <span className="level-tag">{kindLabel[point.kind]}</span>
          <span className="level-tag">CEFR {point.cefr}</span>
          <span className="level-tag">IELTS {point.ieltsBand}</span>
        </div>
        <h2 id="lang-title" className="popup-phrase">
          {point.phrase}
        </h2>
        {point.pronunciation ? (
          <p className="popup-pronunciation">{point.pronunciation}</p>
        ) : null}
        <h3>Meaning</h3>
        <p>{point.meaning}</p>
        <h3>Usage</h3>
        <p>{point.usage}</p>
        <h3>In real life</h3>
        <p>{point.realLifeWhy}</p>
        <h3>Examples</h3>
        <ul>
          {point.examples.map((example) => (
            <li key={example}>{example}</li>
          ))}
        </ul>
      </aside>
    </>,
    mount,
  );
}
