/** Tiny className joiner — keeps JSX readable without pulling in clsx. */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
