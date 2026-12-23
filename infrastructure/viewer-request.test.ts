import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const template = readFileSync(
  new URL("./website.yaml", import.meta.url),
  "utf8",
);
const code = template
  .match(/FunctionCode: !Sub \|\n((?: {8}.*\n|\n)+)/)![1]
  .replaceAll("${DomainName}", "example.com");
const handler = new Function(`${code}; return handler;`)();

const visit = (uri: string, host = "example.com") => {
  const result = handler({
    request: { uri, headers: { host: { value: host } } },
  });
  return result.statusCode
    ? `${result.statusCode} ${result.headers.location.value}`
    : result.uri;
};

test.each([
  ["/", "/index.html"],
  ["/base64/", "/base64/index.html"],
  ["/_astro/app.abc123.js", "/_astro/app.abc123.js"],
  ["/base64", "301 https://example.com/base64/"],
  ["//evil.example/x", "301 https://example.com//evil.example/x/"],
])("%s -> %s", (uri, expected) => {
  expect(visit(uri)).toBe(expected);
});

test("other hosts redirect to the main domain in one step", () => {
  expect(visit("/base64", "www.example.com")).toBe(
    "301 https://example.com/base64/",
  );
  expect(visit("/robots.txt", "d123.cloudfront.net")).toBe(
    "301 https://example.com/robots.txt",
  );
});
