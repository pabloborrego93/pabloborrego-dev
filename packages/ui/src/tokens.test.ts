import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { contrast, parseColors } from "./tokens";

const colors = parseColors(
  readFileSync(new URL("./tokens.css", import.meta.url), "utf8"),
);

const syntax = ["ink", "ink-muted", "accent", "success", "danger", "info"];
const pairs: [background: string, texts: string[]][] = [
  ["bg", ["ink", "ink-muted", "accent"]],
  ["surface", syntax],
  ["surface-raised", syntax],
  ["accent", ["accent-ink"]],
  ["diff-add-bg", ["ink", "success"]],
  ["diff-del-bg", syntax],
  ["diff-add-mark", ["ink"]],
  ["diff-del-mark", ["ink"]],
  ["selection", ["ink"]],
];

test("both themes define the same colors", () => {
  expect(colors).toHaveLength(17);
  for (const c of colors) expect(c.light, c.name).toMatch(/^#/);
});

test.each(["dark", "light"] as const)("%s text is readable", (theme) => {
  const hex = (name: string) => colors.find((c) => c.name === name)![theme];
  const low = pairs.flatMap(([bg, texts]) =>
    texts
      .map((t) => ({ pair: `${t} on ${bg}`, r: contrast(hex(t), hex(bg)) }))
      .filter(({ r }) => r < 4.5)
      .map(({ pair, r }) => `${pair}: ${r.toFixed(2)}`),
  );
  expect(low).toEqual([]);
});
