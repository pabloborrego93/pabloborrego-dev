import {
  Button,
  Checkbox,
  CopyButton,
  Panel,
  TextField,
} from "@pabloborrego/ui";
import { useEffect, useReducer, useRef, useState } from "react";
import { canSplit, initial, reduce } from "./state";
import {
  asText,
  formatAddress,
  formatNetwork,
  halfOf,
  lastAddress,
  listSubnets,
  nameAt,
  percentUsed,
  usableAddresses,
  type Network,
  type Plan,
} from "./subnets";
import "./subnets.css";

const format = (n: number) => n.toLocaleString("en-US");

export function SubnetsTool() {
  const [state, dispatch] = useReducer(reduce, initial);
  const [aws, setAws] = useState(true);
  const map = useRef<HTMLElement>(null);
  const { plan, network, selected, problem, past } = state;

  const subnets = listSubnets(plan, network);
  const current = subnets.find((s) => s.path === selected)!;
  const select = (path: string) => dispatch({ type: "select", path });

  // A button that disables itself would lose the focus of the keyboard.
  useEffect(() => {
    const active = document.activeElement;
    if (active instanceof HTMLButtonElement && active.disabled) {
      map.current!.querySelector<HTMLElement>("[aria-pressed=true]")!.focus();
    }
  }, [plan]);

  return (
    <main className="n-tool">
      <div className="n-network">
        <TextField
          label="Network"
          mono
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          value={state.text}
          error={problem?.error}
          onChange={(e) => dispatch({ type: "write", text: e.target.value })}
        />
        {problem?.fix && (
          <Button
            onClick={() => dispatch({ type: "write", text: problem.fix! })}
          >
            Use {problem.fix}
          </Button>
        )}
        <Checkbox
          label="AWS rules"
          checked={aws}
          onChange={(e) => setAws(e.target.checked)}
        />
      </div>

      <section className="n-map" ref={map} aria-label="Map of the network">
        <Block
          plan={plan}
          network={network}
          path=""
          selected={selected}
          fresh={state.fresh}
          onSelect={select}
        />
      </section>

      <section
        className="pb-panel n-current"
        role="region"
        aria-label="Selected block"
      >
        <div role="status">
          <strong className="pb-mono n-current__network">
            {formatNetwork(current)}
          </strong>{" "}
          <span className="pb-mono pb-muted n-current__range">
            {formatAddress(current.start)} –{" "}
            {formatAddress(lastAddress(current))}
          </span>
          <div>
            <Usable size={current.size} aws={aws} />
          </div>
        </div>
        <div className="n-actions">
          <Button
            variant="primary"
            disabled={!canSplit(state)}
            onClick={() => dispatch({ type: "split" })}
          >
            Split in two
          </Button>
          <Button
            disabled={selected === ""}
            onClick={() => dispatch({ type: "merge" })}
          >
            Merge
          </Button>
          <Button
            disabled={past.length === 0}
            onClick={() => dispatch({ type: "undo" })}
          >
            Undo
          </Button>
        </div>
        <TextField
          label="Name"
          placeholder="Free"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={60}
          value={nameAt(plan, selected)}
          onChange={(e) => dispatch({ type: "name", name: e.target.value })}
        />
      </section>

      <Panel
        className="n-list"
        aria-label="Subnets"
        head={
          <>
            <span className="pb-label pb-grow">
              {subnets.length} {subnets.length === 1 ? "subnet" : "subnets"} ·{" "}
              {Math.round(percentUsed(subnets))}% in use
            </span>
            <CopyButton
              variant="ghost"
              small
              label="Copy list"
              text={asText(subnets)}
            />
          </>
        }
      >
        <ul className="s-list">
          {subnets.map((subnet) => {
            const usable = usableAddresses(subnet.size, aws);
            return (
              <li key={subnet.path}>
                <button
                  type="button"
                  className={subnet === current ? "s-row is-current" : "s-row"}
                  aria-pressed={subnet === current}
                  onClick={() => select(subnet.path)}
                >
                  <span className="pb-grow">
                    <strong className="pb-mono">{formatNetwork(subnet)}</strong>
                    <span className="pb-muted n-name">
                      {subnet.name || "free"}
                    </span>
                  </span>
                  <span className="pb-mono pb-muted">
                    {usable === undefined ? "not in AWS" : format(usable)}
                    {usable !== undefined && (
                      <span className="pb-sr"> usable addresses</span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Panel>
    </main>
  );
}

function Usable({ size, aws }: { size: number; aws: boolean }) {
  const usable = usableAddresses(size, aws);
  if (usable === undefined) return "AWS only allows sizes from /16 to /28.";
  const text = `${format(usable)} usable ${usable === 1 ? "address" : "addresses"}`;
  return aws ? `${text}, 5 reserved by AWS` : text;
}

interface BlockProps {
  plan: Plan;
  network: Network;
  path: string;
  selected: string;
  fresh?: string;
  onSelect: (path: string) => void;
}

function Block({ plan, network, path, ...rest }: BlockProps) {
  if ("halves" in plan) {
    return (
      <div className={path.length % 2 ? "n-halves is-stacked" : "n-halves"}>
        {plan.halves.map((half, i) => (
          <Block
            key={i}
            plan={half}
            network={halfOf(network, i)}
            path={path + i}
            {...rest}
          />
        ))}
      </div>
    );
  }
  const { selected, fresh, onSelect } = rest;
  const name = plan.name.trim();
  const classes = ["n-block"];
  // The color gets stronger with each level, up to the sixth.
  if (name) classes.push("is-used", `is-level-${Math.min(path.length, 6)}`);
  if (fresh !== undefined && path.startsWith(fresh)) classes.push("is-new");
  return (
    <button
      type="button"
      className={classes.join(" ")}
      aria-pressed={path === selected}
      aria-label={`${formatNetwork(network)}, ${name || "free"}`}
      onClick={() => onSelect(path)}
    >
      <span className="n-block__name">{name || "free"}</span>
      <span className="n-block__network">{formatNetwork(network)}</span>
      <span className="n-block__size">/{network.size}</span>
    </button>
  );
}
