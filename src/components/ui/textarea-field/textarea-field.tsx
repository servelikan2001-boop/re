import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import styles from "./textarea-field.module.css";

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  id: string;
  label: string;
};

export function TextareaField({
  id,
  label,
  required = false,
  className,
  ...rest
}: TextareaFieldProps) {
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
      <textarea id={id} className={cn(styles.textarea, "body")} required={required} {...rest} />
    </div>
  );
}
