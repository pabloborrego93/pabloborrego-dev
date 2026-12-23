import { expect, test } from "vitest";
import { highlightJson } from "./highlight";

const kinds = (line: string) =>
  highlightJson(line)
    .filter((t) => t.kind)
    .map((t) => `${t.kind} ${t.text}`);

test("tells keys, strings, numbers and literals apart", () => {
  expect(kinds('  "a": "b", "c" : -1.5e+3, "d": null')).toEqual([
    'key "a"',
    'str "b"',
    'key "c"',
    "num -1.5e+3",
    'key "d"',
    "lit null",
  ]);
});

test("escaped quotes do not end a string", () => {
  expect(kinds(String.raw`"say \"1\" \\"`)).toEqual([
    String.raw`str "say \"1\" \\"`,
  ]);
});

test.each([
  "",
  '{"name": "Ñandú 🦤 <b>"}',
  '"never closed: 12',
  "\t not json at all }",
])("keeps every character of %j", (line) => {
  expect(
    highlightJson(line)
      .map((t) => t.text)
      .join(""),
  ).toBe(line);
});
