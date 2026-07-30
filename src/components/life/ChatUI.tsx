"use client";

import { useEffect, useState, type MouseEvent } from "react";
import type { ChatScene, SceneHandlers } from "@/lib/scenes";
import { LangText } from "./LangText";
import { LifeActions } from "./LifeAction";

export function ChatUI({
  scene,
  handlers,
}: {
  scene: ChatScene;
  handlers: SceneHandlers;
}) {
  const [visible, setVisible] = useState(1);
  const app = scene.app ?? "imessage";

  useEffect(() => {
    setVisible(1);
  }, [scene.id]);

  const allShown = visible >= scene.messages.length;
  const shown = scene.messages.slice(0, visible);

  const revealOrAdvance = (event: MouseEvent) => {
    if (
      event.target instanceof Element &&
      event.target.closest(".expression-mark")
    ) {
      return;
    }
    if (!allShown) {
      setVisible((v) => Math.min(v + 1, scene.messages.length));
      return;
    }
    if (!scene.replies?.length && scene.next) {
      handlers.onAdvance(scene.next);
    }
  };

  return (
    <div className={`life-chat life-chat-${app}`}>
      <header className="life-chat-header">
        <div className="life-chat-avatar">{scene.title.slice(0, 1)}</div>
        <div>
          <div className="life-chat-name">{scene.title}</div>
          {scene.subtitle ? (
            <div className="life-chat-sub">{scene.subtitle}</div>
          ) : null}
        </div>
      </header>

      <div className="life-chat-thread" onClick={revealOrAdvance}>
        {shown.map((msg) => (
          <div
            key={msg.id}
            className={`life-bubble life-bubble-${msg.from}`}
          >
            {msg.from === "system" ? (
              <span className="life-bubble-system">{msg.text}</span>
            ) : (
              <LangText
                text={msg.text}
                language={handlers.language}
                languageIds={msg.languageIds ?? scene.languageIds}
                onLanguage={handlers.onLanguage}
              />
            )}
          </div>
        ))}
        {!allShown ? (
          <p className="life-hint life-hint-inline">Tap for next message</p>
        ) : null}
      </div>

      {allShown && scene.replies?.length ? (
        <LifeActions
          actions={scene.replies}
          onAdvance={handlers.onAdvance}
          filterActions={handlers.filterActions}
        />
      ) : null}

      {allShown && !scene.replies?.length && scene.next ? (
        <div className="life-actions">
          <button
            type="button"
            className="life-btn life-btn-primary"
            onClick={() => handlers.onAdvance(scene.next!)}
          >
            Decide what&apos;s next
          </button>
        </div>
      ) : null}
    </div>
  );
}
