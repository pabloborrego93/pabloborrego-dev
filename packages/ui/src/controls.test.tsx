// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { CodeEditor, CopyButton, Tabs, TextField, highlightJson } from ".";

describe("CopyButton", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
  const clipboard = (writeText: () => Promise<void>) => {
    const spy = vi.fn(writeText);
    vi.stubGlobal("navigator", { clipboard: { writeText: spy } });
    return spy;
  };
  const press = () =>
    act(async () => void fireEvent.click(screen.getByRole("button")));

  test("copies the exact text and confirms it for 2 seconds", async () => {
    vi.useFakeTimers();
    const writeText = clipboard(() => Promise.resolve());
    render(<CopyButton text="SGVsbG8=" />);
    await press();
    expect(writeText).toHaveBeenCalledWith("SGVsbG8=");
    expect(screen.getByRole("button").textContent).toBe("Copied");
    act(() => vi.advanceTimersByTime(1999));
    expect(screen.getByRole("button").textContent).toBe("Copied");
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole("button").textContent).toBe("Copy");
  });

  test("says so when the browser refuses", async () => {
    clipboard(() => Promise.reject(new Error("denied")));
    render(<CopyButton text="x" />);
    await press();
    expect(screen.getByRole("button").textContent).toBe("Not copied");
  });

  test("is disabled when there is nothing to copy", () => {
    render(<CopyButton text="" />);
    expect(screen.getByRole<HTMLButtonElement>("button").disabled).toBe(true);
  });
});

describe("Tabs", () => {
  const tabs = [
    { id: "lines", label: "Lines" },
    { id: "paths", label: "Paths" },
    { id: "summary", label: "Summary" },
  ] as const;
  function Example() {
    const [selected, setSelected] =
      useState<(typeof tabs)[number]["id"]>("lines");
    return (
      <Tabs
        label="View"
        tabs={tabs}
        selected={selected}
        onSelect={setSelected}
        panelId="out"
      />
    );
  }

  test("arrows, Home and End move and select, and wrap around", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    const steps = [
      ["{ArrowRight}", "Paths"],
      ["{End}", "Summary"],
      ["{ArrowRight}", "Lines"],
      ["{ArrowLeft}", "Summary"],
      ["{Home}", "Lines"],
    ] as const;
    for (const [key, expected] of steps) {
      await user.keyboard(key);
      const selected = screen.getByRole("tab", { selected: true });
      expect(selected.textContent, key).toBe(expected);
      expect(document.activeElement, key).toBe(selected);
    }
  });
});

test("TextField links its error to the input", () => {
  render(<TextField label="Timestamp" hint="Seconds" error="Not a digit" />);
  const input = screen.getByLabelText("Timestamp");
  const help = document.getElementById(input.getAttribute("aria-describedby")!);
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(help!.textContent).toBe("Not a digit");
});

describe("CodeEditor", () => {
  function Example({ initial = "" }) {
    const [value, setValue] = useState(initial);
    return (
      <>
        <CodeEditor
          id="input"
          label="Input"
          placeholder="Paste JSON here"
          value={value}
          onChange={setValue}
          highlight={highlightJson}
        />
        <button>Next</button>
      </>
    );
  }
  const box = () => screen.getByRole<HTMLTextAreaElement>("textbox");
  const painted = () =>
    [...document.querySelectorAll(".pb-tx")].map((l) => l.textContent);
  const numbers = () =>
    [...document.querySelectorAll(".pb-ln")].map((l) => l.textContent);

  test("holds and shows exactly the pasted text", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(box());
    await user.paste('{"name": "Ñandú 🦤 <b>"}\n');
    expect(box().value).toBe('{"name": "Ñandú 🦤 <b>"}\n');
    expect(painted()).toEqual(['{"name": "Ñandú 🦤 <b>"}', ""]);
    expect(document.querySelector("b")).toBeNull();
  });

  test("Tab leaves the editor without changing the text", async () => {
    const user = userEvent.setup();
    render(<Example initial="[1]" />);
    await user.click(box());
    await user.tab();
    expect(document.activeElement).toBe(screen.getByText("Next"));
    expect(box().value).toBe("[1]");
  });

  test("when empty shows the placeholder and line 1", () => {
    render(<Example />);
    expect(box().placeholder).toBe("Paste JSON here");
    expect(numbers()).toEqual(["1"]);
  });

  test("marks the line with an error and announces where it is", () => {
    render(
      <CodeEditor
        id="input"
        label="Input"
        value={'{\n  "a": 1,\n  "b": 2\n  "c": 3\n}'}
        highlight={highlightJson}
        error={{ line: 3, column: 9, message: "missing comma" }}
      />,
    );
    expect(document.querySelector(".is-error")!.textContent).toBe('3  "b": 2');
    expect(document.querySelector(".t-err")!.textContent).toBe("2");
    const status = document.getElementById("input-status")!;
    expect(status.textContent).toBe("Line 3, column 9: missing comma");
    expect(status.getAttribute("aria-live")).toBe("polite");
    expect(box().getAttribute("aria-describedby")).toBe("input-status");
  });
});
