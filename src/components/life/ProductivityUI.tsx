"use client";

import type {
  CallScene,
  DocumentScene,
  FigmaScene,
  FormScene,
  NotesScene,
  PollScene,
  QrTicketScene,
  SceneHandlers,
  SocialScene,
  TodoScene,
} from "@/lib/scenes";
import { LangText } from "./LangText";
import { LifeAction, LifeActions } from "./LifeAction";

export function NotesUI({
  scene,
  handlers,
}: {
  scene: NotesScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-notes">
      <div className="life-notes-title">{scene.title}</div>
      <div className="life-notes-body">
        {scene.lines.map((line) => (
          <p key={line}>
            <LangText
              text={line}
              language={handlers.language}
              languageIds={scene.languageIds}
              onLanguage={handlers.onLanguage}
            />
          </p>
        ))}
      </div>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

export function TodoUI({
  scene,
  handlers,
}: {
  scene: TodoScene;
  handlers: SceneHandlers;
}) {
  const items = handlers.filterActions
    ? handlers.filterActions(scene.items)
    : scene.items;

  return (
    <div className="life-todo">
      <div className="life-todo-title">{scene.title}</div>
      {scene.prompt ? (
        <p className="life-todo-prompt">{scene.prompt}</p>
      ) : null}
      <div className="life-todo-list">
        {items.map((item) => (
          <button
            key={item.text + item.next}
            type="button"
            className="life-todo-item life-todo-item-choice"
            onClick={() => handlers.onAdvance(item)}
          >
            <span className="life-todo-check" />
            <span>
              <LangText
                text={item.text}
                language={handlers.language}
                languageIds={item.languageIds ?? scene.languageIds}
                onLanguage={handlers.onLanguage}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CallUI({
  scene,
  handlers,
}: {
  scene: CallScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-call">
      <div className="life-call-avatar">{scene.name.slice(0, 1)}</div>
      <div className="life-call-name">{scene.name}</div>
      <div className="life-call-status">
        <LangText
          text={scene.status}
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

export function SocialUI({
  scene,
  handlers,
}: {
  scene: SocialScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-social">
      <div className="life-social-head">
        <div className="life-social-avatar">{scene.author.slice(0, 1)}</div>
        <div>
          <strong>{scene.author}</strong>
          <div className="life-social-handle">
            {scene.handle} · {scene.time}
          </div>
        </div>
      </div>
      <p className="life-social-body">
        <LangText
          text={scene.body}
          language={handlers.language}
          languageIds={scene.languageIds}
          onLanguage={handlers.onLanguage}
        />
      </p>
      <div className="life-social-likes">{scene.likes}</div>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

export function FigmaUI({
  scene,
  handlers,
}: {
  scene: FigmaScene;
  handlers: SceneHandlers;
}) {
  const decisionComments = scene.comments.some((c) => c.next);

  return (
    <div className="life-figma">
      <div className="life-figma-file">{scene.fileName}</div>
      <div className="life-figma-canvas" aria-hidden>
        <div className="life-figma-frame" />
      </div>
      <div className="life-figma-comments">
        {scene.comments.map((c) => {
          const body = (
            <>
              <strong>{c.author}</strong>
              <p>
                <LangText
                  text={c.text}
                  language={handlers.language}
                  languageIds={c.languageIds ?? scene.languageIds}
                  onLanguage={handlers.onLanguage}
                />
              </p>
            </>
          );

          if (c.next) {
            return (
              <button
                key={c.author + c.text}
                type="button"
                className="life-figma-comment life-figma-comment-choice"
                onClick={() =>
                  handlers.onAdvance({
                    label: c.text,
                    next: c.next!,
                    flag: c.flag,
                    effects: c.effects,
                  })
                }
              >
                {body}
              </button>
            );
          }

          return (
            <div key={c.author + c.text} className="life-figma-comment">
              {body}
            </div>
          );
        })}
      </div>
      {!decisionComments && scene.action ? (
        <div className="life-actions">
          <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
        </div>
      ) : null}
    </div>
  );
}

export function DocumentUI({
  scene,
  handlers,
}: {
  scene: DocumentScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-doc">
      <div className="life-doc-title">{scene.title}</div>
      <div className="life-doc-meta">{scene.meta}</div>
      <div className="life-doc-body">
        {scene.paragraphs.map((p) => (
          <p key={p}>
            <LangText
              text={p}
              language={handlers.language}
              languageIds={scene.languageIds}
              onLanguage={handlers.onLanguage}
            />
          </p>
        ))}
      </div>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

export function QrUI({
  scene,
  handlers,
}: {
  scene: QrTicketScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-qr">
      <div className="life-qr-event">{scene.event}</div>
      <div className="life-qr-code" aria-hidden>
        <div className="life-qr-pattern" />
      </div>
      <div className="life-qr-detail">
        <LangText
          text={scene.detail}
          language={handlers.language}
          languageIds={scene.languageIds}
          onLanguage={handlers.onLanguage}
        />
      </div>
      <div className="life-qr-id">{scene.code}</div>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

export function FormUI({
  scene,
  handlers,
}: {
  scene: FormScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-form">
      <div className="life-form-title">{scene.title}</div>
      <div className="life-form-fields">
        {scene.fields.map((field) => (
          <label key={field.label} className="life-form-field">
            <span>{field.label}</span>
            <div className="life-form-value">
              <LangText
                text={field.value}
                language={handlers.language}
                languageIds={field.languageIds ?? scene.languageIds}
                onLanguage={handlers.onLanguage}
              />
            </div>
          </label>
        ))}
      </div>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

export function PollUI({
  scene,
  handlers,
}: {
  scene: PollScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-poll">
      <div className="life-poll-q">
        <LangText
          text={scene.question}
          language={handlers.language}
          languageIds={scene.languageIds}
          onLanguage={handlers.onLanguage}
        />
      </div>
      <LifeActions
        actions={scene.options}
        onAdvance={handlers.onAdvance}
        filterActions={handlers.filterActions}
      />
    </div>
  );
}
