"use client";

import type {
  ChoiceScene,
  DialogueScene,
  EndingScene,
  Scene,
  SceneHandlers,
  StatusBoardScene,
} from "@/lib/scenes";
import { BoardingPassUI, HotelUI, MenuUI, ReceiptUI } from "./CommerceUI";
import { ChatUI } from "./ChatUI";
import { CalendarUI, EmailUI, MapUI } from "./EmailCalMap";
import { LangText } from "./LangText";
import { LifeAction, LifeActions } from "./LifeAction";
import { LockScreenUI, NotificationUI } from "./LockAndNotify";
import {
  ArrangeUI,
  FindUI,
  ListenUI,
  MemoryUI,
  ReflectUI,
  SpotUI,
} from "./MiniGames";
import {
  CallUI,
  DocumentUI,
  FigmaUI,
  FormUI,
  NotesUI,
  PollUI,
  QrUI,
  SocialUI,
  TodoUI,
} from "./ProductivityUI";

function ChoiceUI({
  scene,
  handlers,
}: {
  scene: ChoiceScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-choice">
      <p className="life-choice-prompt">
        <LangText
          text={scene.prompt}
          language={handlers.language}
          languageIds={scene.languageIds}
          onLanguage={handlers.onLanguage}
        />
      </p>
      <LifeActions
        actions={scene.options}
        onAdvance={handlers.onAdvance}
        filterActions={handlers.filterActions}
      />
    </div>
  );
}

function DialogueUI({
  scene,
  handlers,
}: {
  scene: DialogueScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-dialogue">
      <div className="life-dialogue-card">
        <div className="life-dialogue-avatar">{scene.speaker.slice(0, 1)}</div>
        <div>
          <div className="life-dialogue-name">{scene.speaker}</div>
          {scene.role ? (
            <div className="life-dialogue-role">{scene.role}</div>
          ) : null}
        </div>
      </div>
      <p className="life-dialogue-text">
        <LangText
          text={scene.text}
          language={handlers.language}
          languageIds={scene.languageIds}
          onLanguage={handlers.onLanguage}
        />
      </p>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

function StatusBoardUI({
  scene,
  handlers,
}: {
  scene: StatusBoardScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-board">
      <div className="life-board-title">{scene.title}</div>
      <div className="life-board-rows">
        <div className="life-board-head">
          <span>Flight</span>
          <span>To</span>
          <span>Time</span>
          <span>Gate</span>
          <span>Status</span>
        </div>
        {scene.rows.map((row) => (
          <div
            key={row.code + row.gate}
            className="life-board-row"
            data-hl={row.highlight || undefined}
          >
            <span>{row.code}</span>
            <span>{row.dest}</span>
            <span>{row.time}</span>
            <span>{row.gate}</span>
            <span>{row.status}</span>
          </div>
        ))}
      </div>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

function EndingUI({
  scene,
  handlers,
}: {
  scene: EndingScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-ending">
      <p className="life-ending-kicker">Looking back…</p>
      <h2>{scene.title}</h2>
      <p>
        <LangText
          text={scene.text}
          language={handlers.language}
          languageIds={scene.languageIds}
          onLanguage={handlers.onLanguage}
        />
      </p>
      <div className="life-actions">
        <button
          type="button"
          className="life-btn life-btn-primary"
          onClick={handlers.onFinish}
        >
          Keep this memory
        </button>
      </div>
    </div>
  );
}

export function SceneRenderer({
  scene,
  handlers,
}: {
  scene: Scene;
  handlers: SceneHandlers;
}) {
  switch (scene.ui) {
    case "lockscreen":
      return <LockScreenUI scene={scene} handlers={handlers} />;
    case "notification":
      return <NotificationUI scene={scene} handlers={handlers} />;
    case "chat":
      return <ChatUI scene={scene} handlers={handlers} />;
    case "email":
      return <EmailUI scene={scene} handlers={handlers} />;
    case "calendar":
      return <CalendarUI scene={scene} handlers={handlers} />;
    case "map":
      return <MapUI scene={scene} handlers={handlers} />;
    case "menu":
      return <MenuUI scene={scene} handlers={handlers} />;
    case "boarding-pass":
      return <BoardingPassUI scene={scene} handlers={handlers} />;
    case "hotel":
      return <HotelUI scene={scene} handlers={handlers} />;
    case "receipt":
      return <ReceiptUI scene={scene} handlers={handlers} />;
    case "notes":
      return <NotesUI scene={scene} handlers={handlers} />;
    case "todo":
      return <TodoUI scene={scene} handlers={handlers} />;
    case "call":
      return <CallUI scene={scene} handlers={handlers} />;
    case "social":
      return <SocialUI scene={scene} handlers={handlers} />;
    case "figma":
      return <FigmaUI scene={scene} handlers={handlers} />;
    case "document":
      return <DocumentUI scene={scene} handlers={handlers} />;
    case "qr":
      return <QrUI scene={scene} handlers={handlers} />;
    case "form":
      return <FormUI scene={scene} handlers={handlers} />;
    case "poll":
      return <PollUI scene={scene} handlers={handlers} />;
    case "choice":
      return <ChoiceUI scene={scene} handlers={handlers} />;
    case "dialogue":
      return <DialogueUI scene={scene} handlers={handlers} />;
    case "status-board":
      return <StatusBoardUI scene={scene} handlers={handlers} />;
    case "find":
      return <FindUI scene={scene} handlers={handlers} />;
    case "spot":
      return <SpotUI scene={scene} handlers={handlers} />;
    case "arrange":
      return <ArrangeUI scene={scene} handlers={handlers} />;
    case "listen":
      return <ListenUI scene={scene} handlers={handlers} />;
    case "memory":
      return <MemoryUI scene={scene} handlers={handlers} />;
    case "reflect":
      return <ReflectUI scene={scene} handlers={handlers} />;
    case "ending":
      return <EndingUI scene={scene} handlers={handlers} />;
    default:
      return null;
  }
}
