import { useId, type ComponentProps } from "react";
import { cx } from "./cx";
import { Icon } from "./Icon";

interface TextFieldProps extends ComponentProps<"input"> {
  label: string;
  hint?: string;
  /** Replaces the hint. Say which character or value is wrong. */
  error?: string;
  /** For data that is pasted: timestamps, hashes, paths. */
  mono?: boolean;
}

export function TextField({
  label,
  hint,
  error,
  mono,
  className,
  ...props
}: TextFieldProps) {
  const id = useId();
  const help = error ?? hint;
  return (
    <div className="pb-field">
      <label htmlFor={id}>{label}</label>
      <input
        type="text"
        {...props}
        id={id}
        className={cx("pb-input", mono && "pb-input--mono", className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={help ? `${id}-help` : undefined}
      />
      {help && (
        <span
          id={`${id}-help`}
          className={error ? "pb-error" : "pb-hint"}
          aria-live="polite"
        >
          {error && <Icon name="alert" />}
          {help}
        </span>
      )}
    </div>
  );
}

export function Checkbox({
  label,
  ...props
}: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="pb-check">
      <input {...props} type="checkbox" />
      <span>{label}</span>
    </label>
  );
}
