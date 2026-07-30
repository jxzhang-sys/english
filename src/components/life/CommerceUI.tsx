"use client";

import type {
  BoardingPassScene,
  HotelScene,
  MenuScene,
  ReceiptScene,
  SceneHandlers,
} from "@/lib/scenes";
import { LangText } from "./LangText";
import { LifeAction } from "./LifeAction";

export function MenuUI({
  scene,
  handlers,
}: {
  scene: MenuScene;
  handlers: SceneHandlers;
}) {
  const items = handlers.filterActions
    ? handlers.filterActions(scene.items)
    : scene.items;

  return (
    <div className={`life-menu life-menu-${scene.kind}`}>
      <header className="life-menu-header">
        <div className="life-menu-kicker">
          {scene.kind === "coffee" ? "Café" : "Menu"}
        </div>
        <h2>{scene.venue}</h2>
      </header>
      <div className="life-menu-list">
        {items.map((item) => (
          <button
            key={item.name + item.next}
            type="button"
            className="life-menu-item life-menu-item-choice"
            onClick={() => handlers.onAdvance(item)}
          >
            <div>
              <div className="life-menu-name">
                <LangText
                  text={item.name}
                  language={handlers.language}
                  languageIds={item.languageIds ?? scene.languageIds}
                  onLanguage={handlers.onLanguage}
                />
              </div>
              {item.detail ? (
                <div className="life-menu-detail">{item.detail}</div>
              ) : null}
            </div>
            <div className="life-menu-price">{item.price}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function BoardingPassUI({
  scene,
  handlers,
}: {
  scene: BoardingPassScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-pass">
      <div className="life-pass-airline">{scene.airline}</div>
      <div className="life-pass-route">
        <div>
          <div className="life-pass-code">{scene.from}</div>
          <div className="life-pass-label">From</div>
        </div>
        <div className="life-pass-plane" aria-hidden>
          →
        </div>
        <div>
          <div className="life-pass-code">{scene.to}</div>
          <div className="life-pass-label">To</div>
        </div>
      </div>
      <div className="life-pass-grid">
        <div>
          <div className="life-pass-label">Flight</div>
          <div>{scene.flight}</div>
        </div>
        <div>
          <div className="life-pass-label">Gate</div>
          <div>{scene.gate}</div>
        </div>
        <div>
          <div className="life-pass-label">Seat</div>
          <div>{scene.seat}</div>
        </div>
      </div>
      <div className="life-pass-status" data-warn>
        {scene.status}
      </div>
      {scene.statusNote ? (
        <p className="life-pass-note">
          <LangText
            text={scene.statusNote}
            language={handlers.language}
            languageIds={scene.languageIds}
            onLanguage={handlers.onLanguage}
          />
        </p>
      ) : null}
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

export function HotelUI({
  scene,
  handlers,
}: {
  scene: HotelScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-hotel">
      <div className="life-hotel-name">{scene.name}</div>
      <div className="life-hotel-meta">
        {scene.nights} · {scene.price}
      </div>
      {scene.note ? (
        <p className="life-hotel-note">
          <LangText
            text={scene.note}
            language={handlers.language}
            languageIds={scene.languageIds}
            onLanguage={handlers.onLanguage}
          />
        </p>
      ) : null}
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}

export function ReceiptUI({
  scene,
  handlers,
}: {
  scene: ReceiptScene;
  handlers: SceneHandlers;
}) {
  return (
    <div className="life-receipt">
      <div className="life-receipt-merchant">{scene.merchant}</div>
      <ul className="life-receipt-items">
        {scene.items.map((item) => (
          <li key={item.name}>
            <span>{item.name}</span>
            <span>{item.price}</span>
          </li>
        ))}
      </ul>
      <div className="life-receipt-total">
        <span>Total</span>
        <strong>{scene.total}</strong>
      </div>
      <div className="life-actions">
        <LifeAction action={scene.action} onAdvance={handlers.onAdvance} />
      </div>
    </div>
  );
}
