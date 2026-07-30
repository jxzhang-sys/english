"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getInteraction } from "@/interactions/catalog";

export function PlaygroundDemo({ id }: { id: string }) {
  const item = getInteraction(id);
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromToday = searchParams.get("from") === "today";
  const backHref = fromToday ? "/" : "/lab";
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done || !fromToday) return;
    const timer = window.setTimeout(() => {
      router.replace("/");
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [done, fromToday, router]);

  if (!item) {
    return (
      <div className="lab-page">
        <p>Moment not found.</p>
        <Link href={backHref}>{fromToday ? "Back to today" : "Back"}</Link>
      </div>
    );
  }

  const { Component } = item;

  return (
    <div className="lab-demo">
      <div className="lab-demo-bar">
        <Link href={backHref}>{fromToday ? "Today" : "Close"}</Link>
        <div className="lab-demo-meta">{fromToday ? "A moment" : item.name}</div>
        <span style={{ width: 48 }} />
      </div>
      <div className="lab-demo-stage">
        <Component demo onComplete={() => setDone(true)} />
      </div>
      {done ? (
        <div className="lab-done">
          <strong>{fromToday ? "Moment complete" : "Interaction complete"}</strong>
          {fromToday
            ? "Taking you back to today…"
            : "That felt like living — not reading."}
          {!fromToday ? (
            <div style={{ marginTop: 10 }}>
              <Link href="/lab" style={{ color: "#cfe8d8" }}>
                Try another
              </Link>
            </div>
          ) : (
            <div style={{ marginTop: 10 }}>
              <Link href="/" style={{ color: "#cfe8d8" }}>
                Back to today
              </Link>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
