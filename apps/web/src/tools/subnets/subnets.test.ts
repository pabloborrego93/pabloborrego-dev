import { expect, test } from "vitest";
import { canSplit, initial, reduce, type Action, type State } from "./state";
import {
  asText,
  formatAddress,
  formatNetwork,
  lastAddress,
  listSubnets,
  parseNetwork,
  percentUsed,
  usableAddresses,
} from "./subnets";

const run = (state: State, ...actions: Action[]) =>
  actions.reduce(reduce, state);
const subnets = ({ plan, network }: State) => listSubnets(plan, network);
const summary = (state: State) =>
  subnets(state).map((s) => `${formatNetwork(s)} ${s.name}`.trim());
const write = (text: string): Action => ({ type: "write", text });
const select = (path: string): Action => ({ type: "select", path });
const name = (value: string): Action => ({ type: "name", name: value });
const split: Action = { type: "split" };
const merge: Action = { type: "merge" };
const undo: Action = { type: "undo" };

test.each([
  ["10.0.0.0/16", "10.0.0.0/16"],
  ["  192.168.1.0/24 ", "192.168.1.0/24"],
  ["0.0.0.0/0", "0.0.0.0/0"],
  ["255.255.255.255/32", "255.255.255.255/32"],
])("reads %j", (text, expected) => {
  const result = parseNetwork(text);
  expect("error" in result ? result : formatNetwork(result)).toBe(expected);
});

const example = "Write an IPv4 network, such as 10.0.0.0/16.";
test.each([
  ["", example, undefined],
  ["red ñ", example, undefined],
  ["2001:db8::/32", example, undefined],
  ["10.0.0.0", "The size is missing.", "10.0.0.0/16"],
  ["192.168.1.7", "The size is missing.", "192.168.0.0/16"],
  ["10.0.0.5/16", "A /16 network cannot start at 10.0.0.5.", "10.0.0.0/16"],
  [
    "200.1.2.200/25",
    "A /25 network cannot start at 200.1.2.200.",
    "200.1.2.128/25",
  ],
  ["10.0.256.0/24", "“256” is not a number from 0 to 255.", undefined],
  ["10.010.0.0/16", "“010” is not a number from 0 to 255.", undefined],
  ["10.0.0.0/33", "The size goes from /0 to /32.", undefined],
])("explains what is wrong with %j", (text, error, fix) => {
  expect(parseNetwork(text)).toEqual(fix ? { error, fix } : { error });
});

test("the example has three private subnets, three public ones and a free block", () => {
  expect(summary(initial)).toEqual([
    "10.0.0.0/18 private-a",
    "10.0.64.0/18 private-b",
    "10.0.128.0/18 private-c",
    "10.0.192.0/20 public-a",
    "10.0.208.0/20 public-b",
    "10.0.224.0/20 public-c",
    "10.0.240.0/20",
  ]);
  expect(formatNetwork(initial.network)).toBe(initial.text);
});

test("another network keeps the plan", () => {
  const state = run(initial, write("172.31.0.0/16"));
  expect(summary(state)).toContain("172.31.64.0/18 private-b");
  expect(summary(state)).toHaveLength(7);
});

test("a wrong network keeps the last valid one on screen", () => {
  const state = run(initial, write("10.0.0.5/16"));
  expect(summary(state)).toEqual(summary(initial));
  expect(run(state, write("10.0.0.0/16")).problem).toBeUndefined();
});

test("a network too small for the plan is refused until the plan fits", () => {
  const state = run(initial, write("10.0.0.0/30"));
  expect(state.problem?.error).toBe(
    "This plan needs a network of /28 or larger.",
  );
  expect(summary(state)).toEqual(summary(initial));
  const smaller = run(state, select("110"), merge, merge);
  expect(smaller.problem).toBeUndefined();
  expect(summary(smaller)[0]).toBe("10.0.0.0/32 private-a");
});

test("the first half keeps the name and is selected", () => {
  const state = run(initial, select("00"), split);
  expect(summary(state).slice(0, 2)).toEqual([
    "10.0.0.0/19 private-a",
    "10.0.32.0/19",
  ]);
  expect(state.selected).toBe("000");
});

test("merging from either half recovers the name", () => {
  for (const half of ["000", "001"]) {
    const state = run(initial, select("00"), split, select(half), merge);
    expect(summary(state)).toEqual(summary(initial));
    expect(state.selected).toBe("00");
  }
});

test("merging with a divided half joins everything, with its first name", () => {
  const state = run(initial, select("10"), name(" "), merge);
  expect(summary(state).at(-1)).toBe("10.0.128.0/17 public-a");
});

test("a single block cannot be merged, and a /32 cannot be split", () => {
  const whole = run(initial, select("00"), merge, merge);
  expect(summary(whole)).toEqual(["10.0.0.0/16 private-a"]);
  expect(run(whole, merge)).toBe(whole);
  const smallest = run(whole, write("10.0.0.1/32"));
  expect(canSplit(smallest)).toBe(false);
  expect(run(smallest, split)).toBe(smallest);
});

test("stops at 256 subnets", () => {
  let state = initial;
  while (canSplit(state)) {
    const largest = subnets(state).toSorted((a, b) => a.size - b.size)[0]!;
    state = run(state, select(largest.path), split);
  }
  expect(subnets(state)).toHaveLength(256);
});

test("every change can be undone, and a name is one step", () => {
  const changed = run(
    initial,
    select("1111"),
    name("d"),
    name("db"),
    split,
    merge,
    merge,
  );
  expect(changed.past).toHaveLength(4);
  const back = run(changed, undo, undo, undo);
  expect(summary(back).at(-1)).toBe("10.0.240.0/20 db");
  expect(summary(run(back, undo))).toEqual(summary(initial));
  expect(run(initial, undo)).toBe(initial);
});

test("a named block is in use, unless the name is only spaces", () => {
  const free = percentUsed(subnets(initial));
  expect(free).toBe(93.75);
  const used = run(initial, name("base de datos ñ"));
  expect(summary(used).at(-1)).toBe("10.0.240.0/20 base de datos ñ");
  expect(percentUsed(subnets(used))).toBe(100);
  expect(percentUsed(subnets(run(initial, name("   "))))).toBe(free);
});

test("usable addresses with and without the AWS rules", () => {
  expect([16, 24, 28].map((s) => usableAddresses(s, true))).toEqual([
    65531, 251, 11,
  ]);
  expect([0, 15, 29, 32].map((s) => usableAddresses(s, true))).toEqual(
    Array(4).fill(undefined),
  );
  expect([0, 24, 30, 31, 32].map((s) => usableAddresses(s, false))).toEqual([
    4294967294, 254, 2, 2, 1,
  ]);
});

test("the last address is right in the upper half of the address space", () => {
  const all = parseNetwork("128.0.0.0/1");
  if ("error" in all) throw new Error(all.error);
  expect(formatAddress(lastAddress(all))).toBe("255.255.255.255");
});

test("copies one line per subnet, with a tab before the name", () => {
  const lines = asText(subnets(initial)).split("\n");
  expect(lines).toHaveLength(7);
  expect(lines[0]).toBe("10.0.0.0/18\tprivate-a");
});
