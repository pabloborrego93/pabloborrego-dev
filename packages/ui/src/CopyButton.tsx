import { useEffect, useRef, useState } from "react";
import { Button, type ButtonProps } from "./Button";
import { cx } from "./cx";
import { Icon } from "./Icon";

const states = {
  idle: { icon: "copy", text: "Copy", className: undefined },
  done: { icon: "check", text: "Copied", className: "is-done" },
  failed: { icon: "cross", text: "Not copied", className: "is-failed" },
} as const;

interface Props extends Omit<ButtonProps, "children" | "onClick"> {
  /** Text to copy. The button is disabled while it is empty. */
  text: string;
  /** Say what is copied when it is not obvious. */
  label?: string;
}

export function CopyButton({
  text,
  label = states.idle.text,
  className,
  disabled,
  ...props
}: Props) {
  const [state, setState] = useState<keyof typeof states>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let result: keyof typeof states = "done";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      result = "failed";
    }
    setState(result);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };

  const { icon, text: result, className: stateClass } = states[state];
  return (
    <Button
      {...props}
      className={cx("pb-copy", stateClass, className)}
      disabled={disabled || text === ""}
      onClick={copy}
    >
      <Icon name={icon} />
      <span aria-live="polite">{state === "idle" ? label : result}</span>
    </Button>
  );
}
