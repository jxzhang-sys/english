"use client";

import type { LockScreenScene, NotificationScene, SceneHandlers } from "@/lib/scenes";
import { LangText } from "./LangText";

function isLanguageMark(target: EventTarget | null) {
  return target instanceof Element && !!target.closest(".expression-mark");
}

export function LockScreenUI({
  scene,
  handlers,
}: {
  scene: LockScreenScene;
  handlers: SceneHandlers;
}) {
  return (
    <div
      className="life-lock"
      role="button"
      tabIndex={0}
      onClick={(event) => {
        if (isLanguageMark(event.target)) return;
        handlers.onAdvance(scene.next);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handlers.onAdvance(scene.next);
        }
      }}
    >
      <div className="life-lock-time">{scene.time}</div>
      <div className="life-lock-date">{scene.date}</div>
      {scene.subtitle ? (
        <p className="life-lock-sub">{scene.subtitle}</p>
      ) : null}
      {scene.notification ? (
        <div className="life-lock-notif">
          <div className="life-lock-notif-app">{scene.notification.app}</div>
          <div className="life-lock-notif-title">{scene.notification.title}</div>
          <div className="life-lock-notif-body">
            <LangText
              text={scene.notification.body}
              language={handlers.language}
              languageIds={scene.languageIds}
              onLanguage={handlers.onLanguage}
            />
          </div>
        </div>
      ) : null}
      <div className="life-lock-hint">Tap to open</div>
    </div>
  );
}

export function NotificationUI({
  scene,
  handlers,
}: {
  scene: NotificationScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-notif-stage">
      <div
        className="life-notif-banner"
        role="button"
        tabIndex={0}
        onClick={(event) => {
          if (isLanguageMark(event.target)) return;
          handlers.onAdvance(scene.next);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handlers.onAdvance(scene.next);
          }
        }}
      >
        <div className="life-notif-top">
          <span className="life-notif-app">{scene.app}</span>
          <span>{scene.time ?? "now"}</span>
        </div>
        <div className="life-notif-title">{scene.title}</div>
        <div className="life-notif-body">
          <LangText
            text={scene.body}
            language={handlers.language}
            languageIds={scene.languageIds}
            onLanguage={handlers.onLanguage}
          />
        </div>
      </div>
      <p className="life-hint">Tap notification to continue</p>
    </div>
  );
}
