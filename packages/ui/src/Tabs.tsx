import type { KeyboardEvent } from "react";

/** Id of a tab, for the `aria-labelledby` of the panel it controls. */
export const tabId = (panelId: string, tab: string) => `${panelId}-${tab}`;

interface Props<T extends string> {
  label: string;
  tabs: readonly { id: T; label: string }[];
  selected: T;
  onSelect: (id: T) => void;
  /** Id of the element with `role="tabpanel"` that shows the content. */
  panelId: string;
}

export function Tabs<T extends string>({
  label,
  tabs,
  selected,
  onSelect,
  panelId,
}: Props<T>) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = tabs.length - 1;
    const current = tabs.findIndex((t) => t.id === selected);
    const next = {
      ArrowLeft: current === 0 ? last : current - 1,
      ArrowRight: current === last ? 0 : current + 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onSelect(tabs[next]!.id);
    e.currentTarget
      .querySelectorAll<HTMLElement>('[role="tab"]')
      [next]!.focus();
  };

  return (
    <div
      className="pb-tabs"
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          className="pb-tab"
          id={tabId(panelId, t.id)}
          aria-selected={t.id === selected}
          aria-controls={panelId}
          tabIndex={t.id === selected ? 0 : -1}
          onClick={() => onSelect(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
