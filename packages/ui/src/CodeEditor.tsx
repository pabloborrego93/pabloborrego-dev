import { useState, type ReactNode, type Ref, type SyntheticEvent } from "react";
import { EditorLine } from "./CodeLines";
import { plain, type Token } from "./highlight";
import { Panel } from "./Panel";

export interface CodeError {
  /** Both start at 1. */
  line: number;
  column: number;
  message: string;
}

export interface CodeEditorProps {
  id: string;
  label: string;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
  highlight?: (line: string) => Token[];
  /** Buttons for the panel head. */
  actions?: ReactNode;
  /** Text for the panel foot. An error replaces it. */
  status?: ReactNode;
  error?: CodeError;
  ref?: Ref<HTMLTextAreaElement>;
}

/**
 * A real textarea with transparent text, on top of the same text in color.
 * Undo, search, selection and screen readers are the ones of the browser.
 */
export function CodeEditor({
  id,
  label,
  value,
  onChange,
  readOnly,
  placeholder,
  highlight = plain,
  actions,
  status,
  error,
  ref,
}: CodeEditorProps) {
  const [caret, setCaret] = useState<{ line: number; column: number }>();
  const updateCaret = (e: SyntheticEvent<HTMLTextAreaElement>) => {
    const before = e.currentTarget.value
      .slice(0, e.currentTarget.selectionStart)
      .split("\n");
    setCaret({ line: before.length, column: before.at(-1)!.length + 1 });
  };

  return (
    <Panel
      aria-label={label}
      invalid={!!error}
      head={
        <>
          <label className="pb-label pb-grow" htmlFor={id}>
            {label}
          </label>
          {actions}
        </>
      }
      foot={
        <>
          <span
            id={`${id}-status`}
            className={error ? "pb-minus" : undefined}
            aria-live="polite"
          >
            {error
              ? `Line ${error.line}, column ${error.column}: ${error.message}`
              : status}
          </span>
          <span className="pb-muted pb-mono">
            {caret && `${caret.line}:${caret.column}`}
          </span>
        </>
      }
    >
      <div className="pb-code">
        <div className="pb-code__inner">
          <div aria-hidden="true">
            {value.split(/\r\n?|\n/).map((text, i) => (
              <EditorLine
                key={i}
                text={text}
                number={i + 1}
                highlight={highlight}
                active={caret?.line === i + 1}
                errorColumn={error?.line === i + 1 ? error.column : undefined}
              />
            ))}
          </div>
          <textarea
            ref={ref}
            id={id}
            value={value}
            readOnly={readOnly || !onChange}
            onChange={(e) => onChange?.(e.target.value)}
            onSelect={updateCaret}
            onBlur={() => setCaret(undefined)}
            placeholder={placeholder}
            wrap="off"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-status`}
          />
        </div>
      </div>
    </Panel>
  );
}
