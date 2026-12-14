import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./text-field.module.css";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  icon?: ReactNode;
  hideLabel?: boolean;
};

export function TextField({
  id,
  label,
  icon,
  hideLabel = false,
  required = false,
  className,
  ...rest
}: TextFieldProps) {
  return (
    <div className={cn(styles.field, className)}>
      <label className={cn(styles.label, "caption", hideLabel && "sr-only")} htmlFor={id}>
        {label}
        {required ? (
          <span className={styles.mark} aria-hidden>
            {" *"}
          </span>
        ) : null}
      </label>
      <div className={styles.control}>
        {icon ? (
          <span className={styles.icon} aria-hidden>
            {icon}
          </span>
        ) : null}
        <input
          id={id}
          className={cn(styles.input, "caption", icon && styles.withIcon)}
          required={required}
          {...rest}
        />
      </div>
    </div>
  );
}
