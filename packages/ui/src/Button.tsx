import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="pb-kbd">{children}</kbd>;
}

export interface ButtonProps extends ComponentProps<"button"> {
  /** One primary button per page: the main action of the tool. */
  variant?: "primary" | "secondary" | "ghost";
  small?: boolean;
  shortcut?: string;
}

export function Button({
  variant = "secondary",
  small,
  shortcut,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={cx(
        "pb-btn",
        variant !== "secondary" && `pb-btn--${variant}`,
        small && "pb-btn--sm",
        className,
      )}
    >
      {children}
      {shortcut && <Kbd>{shortcut}</Kbd>}
    </button>
  );
}
