"use client";

import { useMemo } from "react";
import { renderWithLanguage } from "@/lib/text";
import type { LanguagePoint } from "@/lib/types";

type Props = {
  text: string;
  language: LanguagePoint[];
  languageIds?: string[];
  onLanguage: (point: LanguagePoint) => void;
  className?: string;
};

export function LangText({
  text,
  language,
  languageIds,
  onLanguage,
  className,
}: Props) {
  const points = useMemo(() => {
    const fromIds = (languageIds ?? [])
      .map((id) => language.find((l) => l.id === id))
      .filter((p): p is LanguagePoint => !!p);
    const inText = language.filter((e) => {
      const forms = [e.phrase, ...(e.highlights ?? [])].filter(
        (f) => !f.includes("…"),
      );
      const lower = text.toLowerCase();
      return forms.some((f) => lower.includes(f.toLowerCase()));
    });
    const map = new Map<string, LanguagePoint>();
    for (const e of [...fromIds, ...inText]) map.set(e.id, e);
    return Array.from(map.values());
  }, [language, languageIds, text]);

  return (
    <span className={className}>
      {renderWithLanguage(text, points, onLanguage)}
    </span>
  );
}
