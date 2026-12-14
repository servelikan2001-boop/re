import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import styles from "./checkbox.module.css";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  id: string;
  label: string;
  hideLabel?: boolean;
};

export function Checkbox({ id, label, hideLabel = false, className, ...rest }: CheckboxProps) {
  return (
    <label className={cn(styles.checkbox, className)} htmlFor={id}>
      <input id={id} type="checkbox" className={styles.input} {...rest} />
      <span className={styles.box} aria-hidden>
        <svg
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 6.5 4.5 9 10 3" />
        </svg>
      </span>
      <span className={cn(styles.text, "caption", hideLabel && "sr-only")}>{label}</span>
    </label>
  );
}
