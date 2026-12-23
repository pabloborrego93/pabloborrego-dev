import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { filterTools, tools } from "./directory";

const names = (query: string) => filterTools(tools, query).map((t) => t.name);

test("finds tools by related words", () => {
  expect(names("token")).toEqual(["Decode JWT"]);
});

test("ignores case, accents and surrounding spaces", () => {
  expect(names(" JSÓN ")).toEqual(["Compare JSON"]);
});

test("an empty filter lists every tool", () => {
  expect(names("  ")).toHaveLength(tools.length);
});

test("nothing matches an unknown word", () => {
  expect(names("zzz")).toEqual([]);
});

test.each(tools)("$name has a page only if it is available", (tool) => {
  const page = new URL(`../pages/${tool.id}.astro`, import.meta.url);
  expect(existsSync(page)).toBe(tool.available);
});
