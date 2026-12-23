import { Button, CodeLines, Kbd, Panel } from "@pabloborrego/ui";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { filterTools, tools as allTools, type Tool } from "../tools/directory";

export function ToolDirectory({ tools = allTools }: { tools?: Tool[] }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(tools[0]!.id);
  const filter = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const matches = filterTools(tools, query);
  const current =
    matches.find((t) => t.id === selected) ?? matches[0] ?? tools[0]!;

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      const typing =
        e.target instanceof Element && e.target.matches("input, textarea");
      if (e.key !== "/" || typing || e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      filter.current!.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const rows = () => [
    ...(list.current?.querySelectorAll<HTMLElement>(".s-row") ?? []),
  ];
  const focus = (e: KeyboardEvent, target?: HTMLElement | null) => {
    if (!target) return;
    e.preventDefault();
    target.focus();
  };
  const onFilterKeys = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") focus(e, rows()[0]);
    if (e.key === "Enter") rows()[0]?.click();
    if (e.key === "Escape") setQuery("");
  };
  const onListKeys = (e: KeyboardEvent) => {
    const all = rows();
    const i = all.indexOf(e.target as HTMLElement);
    if (e.key === "ArrowDown") focus(e, all[i + 1]);
    if (e.key === "ArrowUp") focus(e, all[i - 1] ?? filter.current);
    if (e.key === "Home") focus(e, all[0]);
    if (e.key === "End") focus(e, all.at(-1));
  };

  return (
    <>
      <div className="s-bar">
        <div className="s-bar__title">
          <h1 className="pb-title">Tools</h1>
          <span className="pb-muted">
            They run in your browser. Nothing leaves your computer.
          </span>
        </div>
        <div className="s-filter">
          <label className="pb-sr" htmlFor="filter">
            Filter tools
          </label>
          <input
            ref={filter}
            id="filter"
            className="pb-input"
            type="text"
            placeholder="Filter: json, token, date…"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onFilterKeys}
          />
          <span className="pb-kbd" aria-hidden="true">
            /
          </span>
        </div>
      </div>
      <main className="s-home">
        <nav className="pb-panel" aria-label="Tools">
          <ul className="s-list" ref={list} onKeyDown={onListKeys}>
            {matches.map((tool) => (
              <li key={tool.id}>
                <Row
                  tool={tool}
                  current={tool === current}
                  onPick={() => setSelected(tool.id)}
                />
              </li>
            ))}
          </ul>
          <div role="status">
            {matches.length === 0 && (
              <div className="s-empty">
                <span>No tool matches “{query.trim()}”.</span>
                <Button
                  onClick={() => {
                    setQuery("");
                    filter.current!.focus();
                  }}
                >
                  Clear filter
                </Button>
              </div>
            )}
          </div>
        </nav>
        <Panel
          aria-label="Example"
          head={
            <span className="pb-label pb-grow">Example · {current.name}</span>
          }
        >
          {current.example.map((part) => (
            <div className="s-part" key={part.label}>
              <span className="pb-label">{part.label}</span>
              <CodeLines lines={part.lines} />
            </div>
          ))}
        </Panel>
      </main>
      <footer className="pb-status">
        <span>
          <Kbd>/</Kbd> filter
        </span>
        <span>
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd> move through the list
        </span>
        {current.available && (
          <span>
            <Kbd>Enter</Kbd> open
          </span>
        )}
      </footer>
    </>
  );
}

interface RowProps {
  tool: Tool;
  current: boolean;
  onPick: () => void;
}

function Row({ tool, current, onPick }: RowProps) {
  const props = {
    className: current ? "s-row is-current" : "s-row",
    onFocus: onPick,
    onMouseEnter: onPick,
  };
  const content = (
    <>
      <span className="pb-grow">
        <strong>{tool.name}</strong>
        <span className="pb-muted">{tool.description}</span>
      </span>
      {tool.available ? (
        <span className="s-path">/{tool.id}</span>
      ) : (
        <span className="pb-muted s-soon">Soon</span>
      )}
    </>
  );
  // A tool without a page is a button that shows its example, also on touch.
  return tool.available ? (
    <a {...props} href={`/${tool.id}/`}>
      {content}
    </a>
  ) : (
    <button {...props} type="button" onClick={onPick}>
      {content}
    </button>
  );
}
