// TODO: Add shared frontend formatting and className utilities
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
