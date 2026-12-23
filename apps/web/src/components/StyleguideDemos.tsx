import {
  Button,
  CodeEditor,
  CopyButton,
  Kbd,
  Panel,
  Tabs,
  highlightJson,
  tabId,
} from "@pabloborrego/ui";
import { useState } from "react";

const views = [
  {
    id: "lines",
    label: "Lines",
    text: "The diff line by line, with signs and line numbers.",
  },
  {
    id: "paths",
    label: "Paths",
    text: "One change per row, with its path: $.retry.backoff",
  },
  {
    id: "summary",
    label: "Summary",
    text: "Totals of added and removed lines.",
  },
] as const;

export function CopyDemo() {
  return <CopyButton text="pabloborrego.dev" />;
}

export function TabsDemo() {
  const [selected, setSelected] =
    useState<(typeof views)[number]["id"]>("lines");
  const panel = "tabs-demo";
  return (
    <>
      <Panel
        aria-label="Tabs example"
        tabs
        head={
          <Tabs
            label="Example views"
            tabs={views}
            selected={selected}
            onSelect={setSelected}
            panelId={panel}
          />
        }
      >
        <div
          id={panel}
          className="g-pad"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={tabId(panel, selected)}
        >
          {views.find((v) => v.id === selected)!.text}
        </div>
      </Panel>
      <div className="g-keys pb-muted">
        <span>
          <Kbd>←</Kbd>
          <Kbd>→</Kbd> switch
        </span>
        <span>
          <Kbd>Home</Kbd>
          <Kbd>End</Kbd> first and last
        </span>
        <span>
          <Kbd>Tab</Kbd> go to the content
        </span>
      </div>
    </>
  );
}

const valid = '{\n  "alg": "HS256",\n  "iat": 1798061280,\n  "admin": false\n}';

export function EditorDemo() {
  const [text, setText] = useState(valid);
  return (
    <div className="g-grid g-editors">
      <CodeEditor
        id="editor-demo"
        label="Input · JSON"
        placeholder="Paste JSON here"
        value={text}
        onChange={setText}
        highlight={highlightJson}
        status={`${text.split("\n").length} lines`}
        actions={
          <Button variant="ghost" small onClick={() => setText("")}>
            Clear
          </Button>
        }
      />
      <CodeEditor
        id="editor-error-demo"
        label="Input · with an error"
        value={valid.replace('"HS256",', '"HS256"')}
        highlight={highlightJson}
        error={{ line: 2, column: 17, message: "missing comma" }}
      />
    </div>
  );
}
