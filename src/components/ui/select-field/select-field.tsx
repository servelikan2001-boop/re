import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import styles from "./select-field.module.css";

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  id: string;
  label: string;
  options: readonly string[];
  placeholder?: string;
};

export function SelectField({
  id,
  label,
  options,
  placeholder,
  required = false,
  className,
  ...rest
}: SelectFieldProps) {
  return (
    <div className={cn(styles.field, className)}>
      <label className={cn(styles.label, "caption")} htmlFor={id}>
        {label}
        {required ? (
          <span className={styles.mark} aria-hidden>
            {" *"}
          </span>
        ) : null}
      </label>
      <div className={styles.control}>
        <select id={id} className={cn(styles.select, "caption")} required={required} {...rest}>
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span className={styles.chevron} aria-hidden>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9.5l6 6 6-6" />
          </svg>
        </span>
      </div>
    </div>
  );
}
