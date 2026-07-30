"use client";

import Link from "next/link";
import {
  interactionCatalog,
  interactionCategories,
} from "@/interactions/catalog";

export function PlaygroundHome() {
  return (
    <div className="lab-page">
      <p className="lab-kicker">Interaction Lab</p>
      <h1>Live through interfaces</h1>
      <p className="lab-lead">
        Each piece is a real micro-app — swipe, reply, order, resolve. Episodes
        will be assembled from these like LEGO.
      </p>

      {interactionCategories.map((category) => {
        const items = interactionCatalog.filter((i) => i.category === category);
        if (!items.length) return null;
        return (
          <div key={category}>
            <div className="lab-cat">{category}</div>
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/lab/${item.id}`}
                className="lab-row"
              >
                <strong>{item.name}</strong>
                <span>
                  {item.blurb} · {item.interaction}
                </span>
              </Link>
            ))}
          </div>
        );
      })}
    </div>
  );
}
