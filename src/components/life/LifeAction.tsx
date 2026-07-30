"use client";

import type { SceneAction } from "@/lib/scenes";

export function LifeAction({
  action,
  onAdvance,
  primary = true,
}: {
  action: SceneAction;
  onAdvance: (action: SceneAction | string) => void;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      className={primary ? "life-btn life-btn-primary" : "life-btn"}
      onClick={() => onAdvance(action)}
    >
      {action.label}
    </button>
  );
}

export function LifeActions({
  actions,
  onAdvance,
  filterActions,
}: {
  actions: SceneAction[];
  onAdvance: (action: SceneAction | string) => void;
  filterActions?: <T extends SceneAction>(actions: T[]) => T[];
}) {
  const visible = filterActions ? filterActions(actions) : actions;
  if (!visible.length) return null;

  return (
    <div className="life-actions">
      {visible.map((action) => (
        <LifeAction
          key={action.label + action.next}
          action={action}
          onAdvance={onAdvance}
          primary={false}
        />
      ))}
    </div>
  );
}
