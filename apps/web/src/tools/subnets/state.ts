import {
  levels,
  listSubnets,
  merge,
  parseNetwork,
  rename,
  split,
  MAX_SUBNETS,
  type Network,
  type NetworkError,
  type Plan,
} from "./subnets";

interface Step {
  plan: Plan;
  selected: string;
}

export interface State extends Step {
  /** What the visitor typed, valid or not. */
  text: string;
  /** The last valid network. */
  network: Network;
  problem?: NetworkError;
  past: Step[];
  /** Typing a name is one step to undo, not one per letter. */
  naming: boolean;
  /** Blocks under this path have just appeared. */
  fresh?: string;
}

export type Action =
  | { type: "write"; text: string }
  | { type: "select"; path: string }
  | { type: "name"; name: string }
  | { type: "split" | "merge" | "undo" };

const MAX_STEPS = 100;

const block = (name: string): Plan => ({ name });
const halves = (a: Plan, b: Plan): Plan => ({ halves: [a, b] });

export const initial: State = {
  text: "10.0.0.0/16",
  network: { start: 10 * 2 ** 24, size: 16 },
  plan: halves(
    halves(block("private-a"), block("private-b")),
    halves(
      block("private-c"),
      halves(
        halves(block("public-a"), block("public-b")),
        halves(block("public-c"), block("")),
      ),
    ),
  ),
  selected: "1111",
  past: [],
  naming: false,
};

export const canSplit = ({ plan, network, selected }: State) =>
  network.size + selected.length < 32 &&
  listSubnets(plan, network).length < MAX_SUBNETS;

export function reduce(state: State, action: Action): State {
  const { plan, selected, past } = state;
  const save = [...past, { plan, selected }].slice(-MAX_STEPS);
  switch (action.type) {
    case "write":
      return withNetwork({ ...state, text: action.text });
    case "select":
      return { ...state, selected: action.path, naming: false };
    case "name":
      return {
        ...state,
        plan: rename(plan, selected, action.name),
        past: state.naming ? past : save,
        naming: true,
      };
    case "split":
      if (!canSplit(state)) return state;
      return withNetwork({
        ...state,
        plan: split(plan, selected),
        selected: `${selected}0`,
        past: save,
        naming: false,
        fresh: selected,
      });
    case "merge": {
      if (selected === "") return state;
      const parent = selected.slice(0, -1);
      return withNetwork({
        ...state,
        plan: merge(plan, parent),
        selected: parent,
        past: save,
        naming: false,
        fresh: parent,
      });
    }
    case "undo": {
      const last = past.at(-1);
      if (!last) return state;
      return withNetwork({
        ...state,
        ...last,
        past: past.slice(0, -1),
        naming: false,
        fresh: undefined,
      });
    }
  }
}

/** Uses the typed network if it is valid and the plan fits in it. */
function withNetwork(state: State): State {
  const result = parseNetwork(state.text);
  if ("error" in result) return { ...state, problem: result };
  const largest = 32 - levels(state.plan);
  if (result.size > largest) {
    return {
      ...state,
      problem: { error: `This plan needs a network of /${largest} or larger.` },
    };
  }
  return { ...state, network: result, problem: undefined };
}
