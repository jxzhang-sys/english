"use client";

import { useState } from "react";
import { SelectableList } from "./primitives";
import type { InteractionProps } from "./types";

export function BoardingPassIx({ onComplete }: InteractionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="ix-pass">
      <button
        type="button"
        className="ix-pass-card"
        onClick={() => setExpanded(true)}
      >
        <div className="ix-pass-airline">British Air</div>
        <div className="ix-pass-route">
          <div>
            <div className="ix-pass-code">LHR</div>
            <div className="ix-muted">From</div>
          </div>
          <div className="ix-pass-arrow">→</div>
          <div>
            <div className="ix-pass-code">AMS</div>
            <div className="ix-muted">To</div>
          </div>
        </div>
        <div className="ix-pass-grid">
          <div>
            <div className="ix-muted">Flight</div>
            <div>BA147</div>
          </div>
          <div>
            <div className="ix-muted">Gate</div>
            <div>B17</div>
          </div>
          <div>
            <div className="ix-muted">Seat</div>
            <div>14A</div>
          </div>
        </div>
        <div className="ix-pass-status">DELAYED</div>
      </button>
      {expanded ? (
        <>
          <p className="ix-pass-note">
            Prolonged delay — unforeseen weather. Out of our hands. We&apos;ll keep
            you posted.
          </p>
          <button type="button" className="ix-btn-primary" onClick={() => onComplete?.()}>
            Add to Wallet
          </button>
        </>
      ) : (
        <div className="ix-complete-hint">Tap pass to expand details</div>
      )}
    </div>
  );
}

export function DepartureBoardIx({ onComplete }: InteractionProps) {
  return (
    <div className="ix-board">
      <div className="ix-board-title">Departures</div>
      {[
        { flight: "BA112", dest: "EDI", time: "13:40", status: "Departed" },
        { flight: "BA147", dest: "AMS", time: "14:05", status: "Delayed", hot: true },
        { flight: "EZY208", dest: "BCN", time: "14:20", status: "Boarding" },
      ].map((row) => (
        <button
          key={row.flight}
          type="button"
          className="ix-board-row"
          data-hot={row.hot || undefined}
          onClick={() => row.hot && onComplete?.()}
        >
          <span>{row.flight}</span>
          <span>{row.dest}</span>
          <span>{row.time}</span>
          <span>{row.status}</span>
        </button>
      ))}
      <div className="ix-complete-hint">Select your delayed flight</div>
    </div>
  );
}

export function CafeMenuIx({ onComplete }: InteractionProps) {
  return (
    <div className="ix-menu">
      <div className="ix-menu-kicker">Café</div>
      <div className="ix-menu-title">Gate Café</div>
      <SelectableList
        confirmLabel="Order"
        onConfirm={() => onComplete?.()}
        items={[
          { id: "fw", title: "Flat white", subtitle: "Your usual", meta: "£3.80" },
          { id: "am", title: "Americano", subtitle: "Black, simple", meta: "£3.20" },
          { id: "tea", title: "English breakfast", subtitle: "For the wait", meta: "£2.90" },
        ]}
      />
    </div>
  );
}

export function ReceiptIx({ onComplete }: InteractionProps) {
  const [tipped, setTipped] = useState(false);

  return (
    <div className="ix-receipt">
      <div className="ix-receipt-store">Gate Café</div>
      <div className="ix-receipt-row">
        <span>Flat white</span>
        <span>£3.80</span>
      </div>
      <div className="ix-receipt-row">
        <span>Service</span>
        <span>£0.00</span>
      </div>
      <div className="ix-receipt-total">
        <span>Total</span>
        <strong>{tipped ? "£4.30" : "£3.80"}</strong>
      </div>
      {!tipped ? (
        <div className="ix-tip-row">
          {["No tip", "£0.50", "£1.00"].map((t) => (
            <button
              key={t}
              type="button"
              className="ix-chip"
              onClick={() => {
                setTipped(true);
                window.setTimeout(() => onComplete?.(), 350);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      ) : (
        <div className="ix-complete-hint">Paid · thank you</div>
      )}
    </div>
  );
}

export function AirbnbIx({ onComplete }: InteractionProps) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="ix-airbnb">
      <div className="ix-airbnb-photo" />
      <div className="ix-airbnb-body">
        <div className="ix-airbnb-title">Sunny loft near the park</div>
        <div className="ix-muted">London · Spacious for two · 4.92</div>
        <p>
          One drawback: third-floor walk-up. Host will reassure you about the
          quiet street.
        </p>
        <div className="ix-row-actions">
          <button
            type="button"
            className="ix-btn-ghost"
            data-on={saved || undefined}
            onClick={() => setSaved(true)}
          >
            {saved ? "Saved" : "Save"}
          </button>
          <button
            type="button"
            className="ix-btn-primary"
            disabled={!saved}
            onClick={() => onComplete?.()}
          >
            Request to book
          </button>
        </div>
      </div>
    </div>
  );
}

export function PackageIx({ onComplete }: InteractionProps) {
  const [step, setStep] = useState(0);
  const steps = ["Ordered", "Shipped", "Out for delivery", "Delivered"];

  return (
    <div className="ix-package">
      <div className="ix-package-title">Order #48291</div>
      <div className="ix-package-track">
        {steps.map((s, i) => (
          <div key={s} className="ix-package-step" data-on={i <= step || undefined}>
            <span />
            {s}
          </div>
        ))}
      </div>
      {step < steps.length - 1 ? (
        <button
          type="button"
          className="ix-btn-primary"
          onClick={() => setStep((s) => s + 1)}
        >
          Refresh tracking
        </button>
      ) : (
        <button type="button" className="ix-btn-primary" onClick={() => onComplete?.()}>
          Confirm delivery
        </button>
      )}
    </div>
  );
}

export function WeatherIx({ onComplete }: InteractionProps) {
  return (
    <div className="ix-weather">
      <div className="ix-weather-temp">18°</div>
      <div className="ix-weather-place">London · Light rain</div>
      <div className="ix-weather-row">
        {["9", "10", "11", "12", "13"].map((h, i) => (
          <button
            key={h}
            type="button"
            className="ix-weather-h"
            onClick={() => i === 2 && onComplete?.()}
          >
            <span>{h}</span>
            <strong>{16 + i}°</strong>
          </button>
        ))}
      </div>
      <div className="ix-complete-hint">Check the 11 o&apos;clock hour</div>
    </div>
  );
}

export function CallIx({ onComplete }: InteractionProps) {
  const [state, setState] = useState<"ringing" | "active" | "ended">("ringing");

  return (
    <div className="ix-call">
      <div className="ix-call-avatar">P</div>
      <div className="ix-call-name">Priya</div>
      <div className="ix-call-status">
        {state === "ringing" && "Incoming call…"}
        {state === "active" && "Connected · 0:12"}
        {state === "ended" && "Call ended"}
      </div>
      <div className="ix-call-actions">
        {state === "ringing" ? (
          <>
            <button
              type="button"
              className="ix-call-decline"
              onClick={() => onComplete?.()}
            >
              Decline
            </button>
            <button
              type="button"
              className="ix-call-accept"
              onClick={() => setState("active")}
            >
              Accept
            </button>
          </>
        ) : state === "active" ? (
          <button
            type="button"
            className="ix-call-decline"
            onClick={() => {
              setState("ended");
              window.setTimeout(() => onComplete?.(), 400);
            }}
          >
            End
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function SpotifyIx({ onComplete }: InteractionProps) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="ix-spotify">
      <div className="ix-spotify-art" />
      <div className="ix-spotify-title">Morning Commute Mix</div>
      <div className="ix-muted">Made for You</div>
      <div className="ix-spotify-controls">
        <button type="button" className="ix-chip" onClick={() => setLiked(true)}>
          {liked ? "Liked" : "Like"}
        </button>
        <button
          type="button"
          className="ix-btn-primary"
          disabled={!liked}
          onClick={() => onComplete?.()}
        >
          Save to library
        </button>
      </div>
    </div>
  );
}

export function InstagramStoryIx({ onComplete }: InteractionProps) {
  const [seg, setSeg] = useState(0);
  const segments = 3;

  return (
    <div className="ix-story">
      <div className="ix-story-bars">
        {Array.from({ length: segments }).map((_, i) => (
          <div key={i} className="ix-story-bar" data-on={i <= seg || undefined} />
        ))}
      </div>
      <button
        type="button"
        className="ix-story-tap"
        onClick={() => {
          if (seg < segments - 1) setSeg((s) => s + 1);
          else onComplete?.();
        }}
      >
        <div className="ix-story-content">
          {seg === 0 && "First day at the internship"}
          {seg === 1 && "Coffee before the review"}
          {seg === 2 && "Fair enough — we ship tomorrow"}
        </div>
        <div className="ix-complete-hint">Tap to advance story</div>
      </button>
    </div>
  );
}

export function LinkedInIx({ onComplete }: InteractionProps) {
  const [reacted, setReacted] = useState(false);

  return (
    <div className="ix-linkedin">
      <div className="ix-li-head">
        <div className="ix-avatar">M</div>
        <div>
          <strong>Maya Chen</strong>
          <div className="ix-muted">Product · 2h</div>
        </div>
      </div>
      <p>
        Constructive feedback is a gift. Today&apos;s reminder: there&apos;s always a
        trade-off — choose deliberately.
      </p>
      <div className="ix-li-actions">
        <button
          type="button"
          className="ix-chip"
          data-on={reacted || undefined}
          onClick={() => setReacted(true)}
        >
          Celebrate
        </button>
        <button
          type="button"
          className="ix-btn-primary"
          disabled={!reacted}
          onClick={() => onComplete?.()}
        >
          Comment
        </button>
      </div>
    </div>
  );
}
