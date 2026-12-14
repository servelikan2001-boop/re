type ClassValue = string | false | null | undefined;

/** Склейка классов CSS-модулей без внешних зависимостей. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}