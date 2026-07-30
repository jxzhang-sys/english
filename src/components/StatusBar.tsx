"use client";

import { useEffect, useState } from "react";

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  });
}

export function StatusBar() {
  const [time, setTime] = useState("9:41");

  useEffect(() => {
    const tick = () => setTime(formatTime(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="status-bar" aria-hidden="true">
      <span className="status-time">{time}</span>
      <div className="status-notch" />
      <div className="status-icons">
        <span className="status-signal" />
        <span className="status-wifi" />
        <span className="status-battery" />
      </div>
    </div>
  );
}
