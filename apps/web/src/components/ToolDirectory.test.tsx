// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { tools } from "../tools/directory";
import { ToolDirectory } from "./ToolDirectory";

// A fixed list, so that publishing a tool does not change these tests.
const some = ["json-diff", "base64", "jwt", "pem", "timestamp"].map((id) => ({
  ...tools.find((t) => t.id === id)!,
  available: id === "json-diff",
}));
const filter = () => screen.getByLabelText<HTMLInputElement>("Filter tools");
const example = () => screen.getByRole("region", { name: "Example" });

test("links to available tools and marks the others as Soon", () => {
  render(<ToolDirectory tools={some} />);
  const link = screen.getByRole("link", { name: /Compare JSON/ });
  expect(link.getAttribute("href")).toBe("/json-diff/");
  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(screen.getByRole("button", { name: /Decode JWT.*Soon/ })).toBeTruthy();
});

test("lists the tools and links without JavaScript", () => {
  const html = renderToString(<ToolDirectory tools={some} />);
  for (const t of some) expect(html).toContain(t.name);
  expect(html).toContain('href="/json-diff/"');
});

test("filters, explains when nothing matches and can be cleared", async () => {
  const user = userEvent.setup();
  render(<ToolDirectory tools={some} />);
  await user.type(filter(), "token");
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  await user.clear(filter());
  await user.type(filter(), "zzz");
  expect(screen.getByRole("status").textContent).toContain(
    "No tool matches “zzz”.",
  );
  await user.click(screen.getByText("Clear filter"));
  expect(screen.getAllByRole("listitem")).toHaveLength(some.length);
});

test("can be used with the keyboard alone", async () => {
  const user = userEvent.setup();
  render(<ToolDirectory tools={some} />);
  const focused = () => document.activeElement!.textContent;

  await user.keyboard("/");
  expect(document.activeElement).toBe(filter());
  expect(filter().value).toBe("");
  await user.keyboard("a/b");
  expect(filter().value).toBe("a/b");
  await user.keyboard("{Escape}{ArrowDown}");
  expect(focused()).toContain("Compare JSON");
  await user.keyboard("{ArrowDown}");
  expect(focused()).toContain("Convert Base64");
  expect(example().textContent).toContain("SGVsbG8sIHfDtnJsZCDwn5GL");
  await user.keyboard("{End}");
  expect(focused()).toContain("Convert timestamp");
  await user.keyboard("{Home}{ArrowUp}");
  expect(document.activeElement).toBe(filter());
});

test("offers Enter only for a tool that can be opened", async () => {
  const user = userEvent.setup();
  render(<ToolDirectory tools={some} />);
  expect(screen.queryByText("Enter")).toBeTruthy();
  await user.hover(screen.getByText("Decode JWT"));
  expect(screen.queryByText("Enter")).toBeNull();
});

test("shows the example of the tool under the pointer", async () => {
  const user = userEvent.setup();
  render(<ToolDirectory tools={some} />);
  await user.hover(screen.getByText("Read PEM certificate"));
  expect(example().textContent).toContain("CN=example.dev");
});
