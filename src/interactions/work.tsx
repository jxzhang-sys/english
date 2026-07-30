"use client";

import { useState } from "react";
import { LongPressSave, SelectableList } from "./primitives";
import type { InteractionProps } from "./types";

export function EmailInboxIx({ onComplete }: InteractionProps) {
  const [opened, setOpened] = useState(false);

  if (opened) {
    return (
      <div className="ix-email">
        <div className="ix-email-subject">Re: Flat 4B — crack & deposit</div>
        <div className="ix-email-meta">Priya Shah · Today 10:12</div>
        <div className="ix-email-body">
          Fair enough. I&apos;ll ask the landlord for a written note. The deposit
          is substantial, but it protects both sides.
        </div>
        <div className="ix-row-actions">
          <button type="button" className="ix-btn-ghost" onClick={() => onComplete?.()}>
            Archive
          </button>
          <button type="button" className="ix-btn-primary" onClick={() => onComplete?.()}>
            Reply later
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="ix-inbox">
      <div className="ix-inbox-title">Inbox</div>
      {[
        {
          id: "1",
          from: "Priya Shah",
          subject: "Re: Flat 4B — crack & deposit",
          preview: "Fair enough. I'll ask the landlord…",
          hot: true,
        },
        {
          id: "2",
          from: "Nest Estates",
          subject: "Your viewing summary",
          preview: "Thanks for coming by Willow Court.",
        },
        {
          id: "3",
          from: "British Air",
          subject: "Boarding pass ready",
          preview: "Add to Wallet before security.",
        },
      ].map((mail) => (
        <button
          key={mail.id}
          type="button"
          className="ix-inbox-row"
          data-hot={mail.hot || undefined}
          onClick={() => {
            if (mail.hot) setOpened(true);
          }}
        >
          <strong>{mail.from}</strong>
          <div>{mail.subject}</div>
          <div className="ix-muted">{mail.preview}</div>
        </button>
      ))}
      <div className="ix-complete-hint">Open the highlighted email</div>
    </div>
  );
}

export function CalendarIx({ onComplete }: InteractionProps) {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="ix-cal">
      <div className="ix-cal-month">July</div>
      <div className="ix-cal-dayline">
        <span>Tuesday</span>
        <span className="ix-cal-pill">22</span>
      </div>
      <div className="ix-cal-events">
        <div className="ix-cal-event">
          <span>14:00</span>
          <div>Focus block</div>
        </div>
        <button
          type="button"
          className="ix-cal-event ix-cal-hot"
          data-on={accepted || undefined}
          onClick={() => setAccepted(true)}
        >
          <span>16:00</span>
          <div>
            <strong>Onboarding redesign review</strong>
            <div className="ix-muted">Room 3 · tap to accept invite</div>
          </div>
        </button>
      </div>
      {accepted ? (
        <button type="button" className="ix-btn-primary" onClick={() => onComplete?.()}>
          Add to today
        </button>
      ) : (
        <div className="ix-complete-hint">Accept the review invite</div>
      )}
    </div>
  );
}

export function MapsIx({ onComplete }: InteractionProps) {
  const [mode, setMode] = useState<"browse" | "navigating">("browse");

  return (
    <div className="ix-maps">
      <div className="ix-maps-canvas" data-nav={mode === "navigating" || undefined}>
        <div className="ix-maps-route" />
        <div className="ix-maps-pin" />
      </div>
      <div className="ix-maps-sheet">
        <div className="ix-maps-dest">Willow Court · Flat 4B</div>
        <div className="ix-maps-eta">8 min · 0.6 mi</div>
        {mode === "browse" ? (
          <button
            type="button"
            className="ix-btn-primary"
            onClick={() => setMode("navigating")}
          >
            Start navigation
          </button>
        ) : (
          <>
            <p className="ix-maps-turn">Turn left onto Grove Road</p>
            <button type="button" className="ix-btn-primary" onClick={() => onComplete?.()}>
              I&apos;ve arrived
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function UberIx({ onComplete }: InteractionProps) {
  const [step, setStep] = useState(0);

  return (
    <div className="ix-uber">
      <div className="ix-uber-map">
        <div className="ix-uber-car" style={{ left: `${18 + step * 28}%` }} />
      </div>
      <div className="ix-uber-sheet">
        <div className="ix-uber-status">
          {step === 0 && "Driver is 4 min away"}
          {step === 1 && "Driver arriving"}
          {step === 2 && "Trip in progress"}
        </div>
        <div className="ix-uber-driver">Sam · Blue Prius · 4.9</div>
        {step < 2 ? (
          <button
            type="button"
            className="ix-btn-primary"
            onClick={() => setStep((s) => s + 1)}
          >
            {step === 0 ? "Track ride" : "Start trip"}
          </button>
        ) : (
          <button type="button" className="ix-btn-primary" onClick={() => onComplete?.()}>
            End trip
          </button>
        )}
      </div>
    </div>
  );
}

export function FigmaIx({ onComplete }: InteractionProps) {
  const [resolved, setResolved] = useState<string[]>([]);

  const comments = [
    { id: "1", author: "Jordan", text: "Permissions before value — rationale?" },
    { id: "2", author: "Maya", text: "Trade-off between data and delight." },
  ];

  return (
    <div className="ix-figma">
      <div className="ix-figma-file">Onboarding · v3</div>
      <div className="ix-figma-canvas">
        <div className="ix-figma-frame" />
      </div>
      <div className="ix-figma-list">
        {comments.map((c) => (
          <div key={c.id} className="ix-figma-c" data-done={resolved.includes(c.id) || undefined}>
            <strong>{c.author}</strong>
            <p>{c.text}</p>
            <button
              type="button"
              className="ix-link"
              disabled={resolved.includes(c.id)}
              onClick={() => setResolved((r) => [...r, c.id])}
            >
              {resolved.includes(c.id) ? "Resolved" : "Resolve"}
            </button>
          </div>
        ))}
      </div>
      {resolved.length >= 2 ? (
        <button type="button" className="ix-btn-primary" onClick={() => onComplete?.()}>
          Close review
        </button>
      ) : (
        <div className="ix-complete-hint">Resolve both comments</div>
      )}
    </div>
  );
}

export function NotesIx({ onComplete }: InteractionProps) {
  return (
    <div className="ix-notes">
      <div className="ix-notes-title">Viewing checklist</div>
      <LongPressSave onSave={() => onComplete?.()} label="Hold phrase to save">
        <p>
          While the flat is charming, the crack still concerns me. Raise a
          concern calmly. Deposit looks substantial.
        </p>
      </LongPressSave>
    </div>
  );
}

export function TodoIx({ onComplete }: InteractionProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const items = [
    { id: "1", text: "Message dinner about the delay" },
    { id: "2", text: "Ask if they'll compensate past 3 hours" },
    { id: "3", text: "Keep them posted when boarding starts" },
  ];
  const all = items.every((i) => checked[i.id]);

  return (
    <div className="ix-todo">
      <div className="ix-todo-title">Before boarding</div>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="ix-todo-row"
          onClick={() => setChecked((c) => ({ ...c, [item.id]: !c[item.id] }))}
        >
          <span className="ix-check" data-on={checked[item.id] || undefined} />
          <span data-done={checked[item.id] || undefined}>{item.text}</span>
        </button>
      ))}
      {all ? (
        <button type="button" className="ix-btn-primary" onClick={() => onComplete?.()}>
          All clear
        </button>
      ) : (
        <div className="ix-complete-hint">Check off each item</div>
      )}
    </div>
  );
}

export function DocsCommentsIx({ onComplete }: InteractionProps) {
  return (
    <SelectableList
      confirmLabel="Apply suggestion"
      onConfirm={() => onComplete?.()}
      items={[
        {
          id: "a",
          title: "Maya",
          subtitle: "Prioritise the value moment first.",
          meta: "Suggest",
        },
        {
          id: "b",
          title: "Jordan",
          subtitle: "Not only unclear — but also too early.",
          meta: "Suggest",
        },
      ]}
    />
  );
}
