"use client";

import { useState } from "react";
import { ReplyComposer, SwipeUpGate } from "./primitives";
import type { InteractionProps } from "./types";

export function LockScreenIx({ onComplete }: InteractionProps) {
  return (
    <SwipeUpGate label="Swipe up to unlock" onUnlock={() => onComplete?.()}>
      <div className="ix-lock">
        <div className="ix-lock-time">9:41</div>
        <div className="ix-lock-date">Saturday, July 12</div>
        <div className="ix-lock-card">
          <div className="ix-lock-app">Messages</div>
          <div className="ix-lock-title">Priya</div>
          <div className="ix-lock-body">I&apos;m upstairs — Flat 4B.</div>
        </div>
      </div>
    </SwipeUpGate>
  );
}

export function NotificationIx({ onComplete }: InteractionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="ix-notif-stage">
      <button
        type="button"
        className="ix-notif"
        data-expanded={expanded || undefined}
        onClick={() => {
          if (!expanded) {
            setExpanded(true);
            return;
          }
          onComplete?.();
        }}
      >
        <div className="ix-notif-top">
          <span>CALENDAR</span>
          <span>now</span>
        </div>
        <div className="ix-notif-title">Design review in 5 min</div>
        {expanded ? (
          <div className="ix-notif-body">
            Room 3 · Maya & Jordan. Tap again to open Calendar.
          </div>
        ) : (
          <div className="ix-notif-hint">Tap to expand</div>
        )}
      </button>
    </div>
  );
}

export function IMessageIx({ onComplete }: InteractionProps) {
  const [msgs, setMsgs] = useState<
    { id: string; from: "them" | "you"; text: string }[]
  >([
    { id: "1", from: "them", text: "Running 5 min late — hang in there." },
    { id: "2", from: "them", text: "Want anything from the café?" },
  ]);
  const [done, setDone] = useState(false);

  return (
    <div className="ix-chat ix-imessage">
      <header className="ix-chat-head">
        <div className="ix-avatar">A</div>
        <div>
          <strong>Alex</strong>
          <div className="ix-muted">iMessage</div>
        </div>
      </header>
      <div className="ix-chat-thread">
        {msgs.map((m) => (
          <div key={m.id} className={`ix-bubble ix-bubble-${m.from}`}>
            {m.text}
          </div>
        ))}
      </div>
      {!done ? (
        <ReplyComposer
          options={[
            "A flat white — I owe you one.",
            "I'm good, thanks!",
            "It slipped my mind to eat.",
          ]}
          onSend={(text) => {
            setMsgs((prev) => [
              ...prev,
              { id: String(prev.length + 1), from: "you", text },
            ]);
            setDone(true);
            window.setTimeout(() => onComplete?.(), 450);
          }}
        />
      ) : (
        <div className="ix-complete-hint">Reply sent</div>
      )}
    </div>
  );
}

export function SlackIx({ onComplete }: InteractionProps) {
  const [reacted, setReacted] = useState(false);
  const [replied, setReplied] = useState(false);

  return (
    <div className="ix-chat ix-slack">
      <header className="ix-chat-head ix-slack-head">
        <strong>#design-crit</strong>
        <div className="ix-muted">3 members</div>
      </header>
      <div className="ix-chat-thread">
        <div className="ix-slack-msg">
          <strong>Maya</strong>
          <p>Keep it constructive today — if something feels rough, say so.</p>
          <div className="ix-reacts">
            {["Like", "Insight", "Agree"].map((label) => (
              <button
                key={label}
                type="button"
                className="ix-react"
                data-on={reacted && label === "Insight" ? true : undefined}
                onClick={() => setReacted(true)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {replied ? (
          <div className="ix-slack-msg ix-slack-you">
            <strong>You</strong>
            <p>I&apos;m with you on that. Let&apos;s take a step back.</p>
          </div>
        ) : null}
      </div>
      {!replied ? (
        <ReplyComposer
          placeholder="Message #design-crit"
          options={[
            "I'm with you on that.",
            "You've got a point.",
            "Let's take a step back.",
          ]}
          onSend={() => {
            if (!reacted) setReacted(true);
            setReplied(true);
            window.setTimeout(() => onComplete?.(), 400);
          }}
        />
      ) : (
        <div className="ix-complete-hint">Thread updated</div>
      )}
    </div>
  );
}

export function WhatsAppIx({ onComplete }: InteractionProps) {
  const [playing, setPlaying] = useState(false);
  const [heard, setHeard] = useState(false);

  return (
    <div className="ix-chat ix-whatsapp">
      <header className="ix-chat-head ix-wa-head">
        <div className="ix-avatar">R</div>
        <div>
          <strong>Rina</strong>
          <div className="ix-muted">online</div>
        </div>
      </header>
      <div className="ix-chat-thread">
        <div className="ix-bubble ix-bubble-them">Gate changed to B17</div>
        <button
          type="button"
          className="ix-voice"
          onClick={() => {
            setPlaying(true);
            window.setTimeout(() => {
              setPlaying(false);
              setHeard(true);
            }, 1200);
          }}
        >
          <span className="ix-voice-play">{playing ? "…" : "▶"}</span>
          <span className="ix-voice-wave" data-playing={playing || undefined} />
          <span>0:07</span>
        </button>
        {heard ? (
          <div className="ix-bubble ix-bubble-you">Got it — on my way.</div>
        ) : null}
      </div>
      {heard ? (
        <button type="button" className="ix-btn-primary" onClick={() => onComplete?.()}>
          Leave chat
        </button>
      ) : (
        <div className="ix-complete-hint">Play the voice message</div>
      )}
    </div>
  );
}
