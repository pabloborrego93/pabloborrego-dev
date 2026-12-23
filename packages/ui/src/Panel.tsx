import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

interface Props extends ComponentProps<"section"> {
  head: ReactNode;
  foot?: ReactNode;
  invalid?: boolean;
  /** The head starts with tabs, which touch the border. */
  tabs?: boolean;
}

export function Panel({
  head,
  foot,
  invalid,
  tabs,
  className,
  children,
  ...props
}: Props) {
  return (
    <section
      {...props}
      className={cx("pb-panel", invalid && "is-invalid", className)}
    >
      <div className={cx("pb-panel__head", tabs && "pb-panel__head--tabs")}>
        {head}
      </div>
      {children}
      {foot && <div className="pb-panel__foot">{foot}</div>}
    </section>
  );
}
