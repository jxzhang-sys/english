"use client";

import { useRef, useState, type ReactNode } from "react";

/** Swipe / drag up to unlock or dismiss — Apple-like gate. */
export function SwipeUpGate({
  label = "Swipe up to open",
  onUnlock,
  children,
}: {
  label?: string;
  onUnlock: () => void;
  children: ReactNode;
}) {
  const startY = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  const onStart = (y: number) => {
    startY.current = y;
  };

  const onMove = (y: number) => {
    if (startY.current == null || unlocked) return;
    const dy = Math.min(0, y - startY.current);
    setOffset(dy);
  };

  const onEnd = () => {
    if (startY.current == null || unlocked) return;
    if (offset < -56) {
      setUnlocked(true);
      setOffset(-120);
      onUnlock();
    } else {
      setOffset(0);
    }
    startY.current = null;
  };

  return (
    <div
      className="ix-swipe-gate"
      style={{ transform: `translateY(${offset}px)` }}
      onTouchStart={(e) => onStart(e.touches[0].clientY)}
      onTouchMove={(e) => onMove(e.touches[0].clientY)}
      onTouchEnd={onEnd}
      onMouseDown={(e) => onStart(e.clientY)}
      onMouseMove={(e) => {
        if (e.buttons === 1) onMove(e.clientY);
      }}
      onMouseUp={onEnd}
      onMouseLeave={onEnd}
    >
      {children}
      {!unlocked ? <div className="ix-swipe-hint">{label}</div> : null}
    </div>
  );
}

export function ReplyComposer({
  options,
  onSend,
  placeholder = "iMessage",
}: {
  options: string[];
  onSend: (text: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="ix-composer">
      <div className="ix-composer-field">{placeholder}</div>
      <div className="ix-composer-chips">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className="ix-chip"
            onClick={() => onSend(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SelectableList({
  items,
  onConfirm,
  confirmLabel = "Confirm",
}: {
  items: { id: string; title: string; subtitle?: string; meta?: string }[];
  onConfirm: (id: string) => void;
  confirmLabel?: string;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="ix-select-list">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="ix-select-row"
          data-selected={selected === item.id || undefined}
          onClick={() => setSelected(item.id)}
        >
          <div>
            <div className="ix-select-title">{item.title}</div>
            {item.subtitle ? (
              <div className="ix-select-sub">{item.subtitle}</div>
            ) : null}
          </div>
          {item.meta ? <div className="ix-select-meta">{item.meta}</div> : null}
        </button>
      ))}
      <button
        type="button"
        className="ix-btn-primary"
        disabled={!selected}
        onClick={() => selected && onConfirm(selected)}
      >
        {confirmLabel}
      </button>
    </div>
  );
}

export function LongPressSave({
  onSave,
  children,
  label = "Hold to save",
}: {
  onSave: () => void;
  children: ReactNode;
  label?: string;
}) {
  const timer = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [saved, setSaved] = useState(false);

  const clear = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    if (!saved) setProgress(0);
  };

  const start = () => {
    if (saved) return;
    const started = Date.now();
    timer.current = window.setInterval(() => {
      const p = Math.min(1, (Date.now() - started) / 700);
      setProgress(p);
      if (p >= 1) {
        clear();
        setSaved(true);
        onSave();
      }
    }, 16);
  };

  return (
    <div
      className="ix-longpress"
      onPointerDown={start}
      onPointerUp={clear}
      onPointerLeave={clear}
      onPointerCancel={clear}
    >
      {children}
      <div className="ix-longpress-bar" style={{ width: `${progress * 100}%` }} />
      <div className="ix-longpress-label">{saved ? "Saved" : label}</div>
    </div>
  );
}
