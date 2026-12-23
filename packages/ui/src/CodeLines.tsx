import { memo } from "react";
import { cx } from "./cx";
import type { Token } from "./highlight";

export interface CodeLine {
  tokens: Token[];
  /** Line number or sign shown in the gutter. */
  mark?: string;
  state?: "active" | "error" | "add" | "del";
}

/** Colored lines that cannot be edited. */
export function CodeLines({ lines }: { lines: CodeLine[] }) {
  return (
    <div className="pb-code">
      <div className="pb-code__inner">
        {lines.map((line, i) => (
          <Line key={i} {...line} />
        ))}
      </div>
    </div>
  );
}

function Line({ tokens, mark, state }: CodeLine) {
  return (
    <div className={cx("pb-line", state && `is-${state}`)}>
      <span className="pb-ln">{mark}</span>
      <span className="pb-tx">
        {tokens.map((t, i) => (
          <span key={i} className={t.kind && `t-${t.kind}`}>
            {t.text}
          </span>
        ))}
      </span>
    </div>
  );
}

interface EditorLineProps {
  text: string;
  number: number;
  highlight: (line: string) => Token[];
  active: boolean;
  /** Column of the error in this line, starting at 1. */
  errorColumn?: number;
}

/** Memoized, so typing only repaints the lines that changed. */
export const EditorLine = memo(function EditorLine({
  text,
  number,
  highlight,
  active,
  errorColumn,
}: EditorLineProps) {
  const tokens = highlight(text);
  const wrong = errorColumn ? tokenAt(tokens, errorColumn - 1) : -1;
  return (
    <div
      className={cx(
        "pb-line",
        errorColumn !== undefined ? "is-error" : active && "is-active",
      )}
    >
      <span className="pb-ln">{number}</span>
      <span className="pb-tx">
        {tokens.map((t, i) => (
          <span
            key={i}
            className={
              cx(t.kind && `t-${t.kind}`, i === wrong && "t-err") || undefined
            }
          >
            {t.text}
          </span>
        ))}
      </span>
    </div>
  );
});

/** The token at that position, or the last one when the line is too short. */
function tokenAt(tokens: Token[], offset: number) {
  let end = 0;
  const found = tokens.findIndex((t) => (end += t.text.length) > offset);
  return found >= 0 ? found : tokens.findLastIndex((t) => t.text.trim());
}
