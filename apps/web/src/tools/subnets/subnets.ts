/** An IPv4 network: its first address as a number, and its prefix length. */
export interface Network {
  start: number;
  size: number;
}

export interface NetworkError {
  error: string;
  /** What the visitor probably meant. */
  fix?: string;
}

/**
 * How a network is divided. It has no addresses: they come from the network and
 * the position in the tree, so blocks cannot overlap.
 */
export type Plan = { name: string } | { halves: [Plan, Plan] };

export interface Subnet extends Network {
  /** Position in the plan: "01" is the second half of the first half. */
  path: string;
  /** Empty when the block is free. */
  name: string;
}

export const MAX_SUBNETS = 256;

// Addresses do not fit in the 32-bit operators of JavaScript (<<, &), so this
// file only uses arithmetic.
const addresses = (size: number) => 2 ** (32 - size);

export const formatAddress = (n: number) =>
  [24, 16, 8, 0].map((bits) => Math.floor(n / 2 ** bits) % 256).join(".");

export const formatNetwork = ({ start, size }: Network) =>
  `${formatAddress(start)}/${size}`;

export const lastAddress = ({ start, size }: Network) =>
  start + addresses(size) - 1;

export function parseNetwork(text: string): Network | NetworkError {
  const match = /^(\d+)\.(\d+)\.(\d+)\.(\d+)(?:\/(\d+))?$/.exec(text.trim());
  if (!match) {
    return { error: "Write an IPv4 network, such as 10.0.0.0/16." };
  }
  const parts = match.slice(1, 5);
  // Some programs read 010 as octal, so it is not accepted.
  const wrong = parts.find((p) => String(Number(p)) !== p || Number(p) > 255);
  if (wrong !== undefined) {
    return { error: `“${wrong}” is not a number from 0 to 255.` };
  }
  const address = parts.reduce((n, p) => n * 256 + Number(p), 0);
  if (match[5] === undefined) {
    const start = address - (address % addresses(16));
    return {
      error: "The size is missing.",
      fix: formatNetwork({ start, size: 16 }),
    };
  }
  const size = Number(match[5]);
  if (size > 32) return { error: "The size goes from /0 to /32." };
  const start = address - (address % addresses(size));
  if (start !== address) {
    return {
      error: `A /${size} network cannot start at ${formatAddress(address)}.`,
      fix: formatNetwork({ start, size }),
    };
  }
  return { start, size };
}

export function listSubnets(
  plan: Plan,
  { start, size }: Network,
  path = "",
): Subnet[] {
  if (!("halves" in plan)) {
    return [{ start, size, path, name: plan.name.trim() }];
  }
  return plan.halves.flatMap((half, i) =>
    listSubnets(half, halfOf({ start, size }, i), path + i),
  );
}

export const halfOf = ({ start, size }: Network, i: number): Network => ({
  start: start + i * addresses(size + 1),
  size: size + 1,
});

/** How many times the most divided part of the plan has been split. */
export const levels = (plan: Plan): number =>
  "halves" in plan ? 1 + Math.max(...plan.halves.map(levels)) : 0;

/** The plan with one of its nodes replaced. */
function replace(plan: Plan, path: string, change: (node: Plan) => Plan): Plan {
  if (path === "" || !("halves" in plan)) return change(plan);
  const [first, second] = plan.halves;
  const rest = path.slice(1);
  return {
    halves:
      path[0] === "0"
        ? [replace(first, rest, change), second]
        : [first, replace(second, rest, change)],
  };
}

/** The first half keeps the name and the second one is free. */
export const split = (plan: Plan, path: string) =>
  replace(plan, path, (node) => ({ halves: [node, { name: "" }] }));

/** Makes a single block of everything inside, with its first name. */
export const merge = (plan: Plan, path: string) =>
  replace(plan, path, (node) => ({ name: firstName(node) }));

export const rename = (plan: Plan, path: string, name: string) =>
  replace(plan, path, () => ({ name }));

const firstName = (plan: Plan): string =>
  "halves" in plan
    ? firstName(plan.halves[0]) || firstName(plan.halves[1])
    : plan.name.trim();

export const nameAt = (plan: Plan, path: string): string => {
  if (!("halves" in plan)) return plan.name;
  return nameAt(plan.halves[path[0] === "1" ? 1 : 0], path.slice(1));
};

/** Undefined when AWS does not allow a subnet of that size. */
export function usableAddresses(size: number, aws: boolean) {
  if (aws) return size >= 16 && size <= 28 ? addresses(size) - 5 : undefined;
  // A /31 is a link between two devices (RFC 3021) and a /32 a single one.
  return size >= 31 ? addresses(size) : addresses(size) - 2;
}

export function percentUsed(subnets: Subnet[]) {
  const total = (list: Subnet[]) =>
    list.reduce((sum, { size }) => sum + addresses(size), 0);
  return (total(subnets.filter((s) => s.name)) / total(subnets)) * 100;
}

export const asText = (subnets: Subnet[]) =>
  subnets.map((s) => `${formatNetwork(s)}\t${s.name}`).join("\n");
