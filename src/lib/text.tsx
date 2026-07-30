import type { ReactNode } from "react";
import type { LanguagePoint } from "./types";

function matchForms(point: LanguagePoint): string[] {
  const forms = [point.phrase, ...(point.highlights ?? [])];
  // Skip ellipsis-only display forms that won't appear in prose
  return forms.filter((f) => !f.includes("…") && f.trim().length > 0);
}

/** Split text and wrap known language phrases as interactive marks. */
export function renderWithLanguage(
  text: string,
  points: LanguagePoint[],
  onOpen: (point: LanguagePoint) => void,
): ReactNode[] {
  if (!points.length) return [text];

  const entries = points.flatMap((point) =>
    matchForms(point).map((form) => ({ form, point })),
  );

  const sorted = [...entries].sort((a, b) => b.form.length - a.form.length);
  if (!sorted.length) return [text];

  const pattern = sorted
    .map((e) => e.form.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

  const regex = new RegExp(`(${pattern})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) => {
    const match = sorted.find(
      (e) => e.form.toLowerCase() === part.toLowerCase(),
    );
    if (!match) return <span key={index}>{part}</span>;

    return (
      <button
        key={index}
        type="button"
        className="expression-mark"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onOpen(match.point);
        }}
        onPointerDown={(event) => {
          event.stopPropagation();
        }}
      >
        {part}
      </button>
    );
  });
}
