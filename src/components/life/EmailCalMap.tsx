"use client";

import type {
  CalendarScene,
  EmailScene,
  MapScene,
  SceneHandlers,
} from "@/lib/scenes";
import { LangText } from "./LangText";
import { LifeAction } from "./LifeAction";

export function EmailUI({
  scene,
  handlers,
}: {
  scene: EmailScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-email">
      <header className="life-email-header">
        <div className="life-email-subject">{scene.subject}</div>
        <div className="life-email-meta">
          <div>
            <strong>From</strong> {scene.from}
          </div>
          <div>
            <strong>To</strong> {scene.to}
          </div>
          <div className="life-email-time">{scene.time}</div>
        </div>
      </header>
      <div className="life-email-body">
        <LangText
          text={scene.body}
          language={handlers.language}
          languageIds={scene.languageIds}
          onLanguage={handlers.onLanguage}
        />
      </div>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

export function CalendarUI({
  scene,
  handlers,
}: {
  scene: CalendarScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-cal">
      <header className="life-cal-header">
        <div className="life-cal-month">{scene.monthLabel}</div>
        <div className="life-cal-dayrow">
          <span className="life-cal-weekday">{scene.weekday}</span>
          <span className="life-cal-day">{scene.day}</span>
        </div>
      </header>
      <div className="life-cal-list">
        {scene.events.map((event) => (
          <div
            key={event.time + event.title}
            className="life-cal-event"
            data-highlight={event.highlight || undefined}
          >
            <div className="life-cal-time">{event.time}</div>
            <div>
              <div className="life-cal-title">
                <LangText
                  text={event.title}
                  language={handlers.language}
                  languageIds={scene.languageIds}
                  onLanguage={handlers.onLanguage}
                />
              </div>
              {event.place ? (
                <div className="life-cal-place">{event.place}</div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

export function MapUI({
  scene,
  handlers,
}: {
  scene: MapScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-map">
      <div className="life-map-canvas" aria-hidden>
        <div className="life-map-route" />
        <div className="life-map-pin" />
      </div>
      <div className="life-map-sheet">
        <div className="life-map-dest">{scene.destination}</div>
        <div className="life-map-meta">
          {scene.eta} · {scene.distance}
        </div>
        <p className="life-map-instruction">
          <LangText
            text={scene.instruction}
            language={handlers.language}
            languageIds={scene.languageIds}
            onLanguage={handlers.onLanguage}
          />
        </p>
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}
