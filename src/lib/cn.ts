
/**
 * Minimal class-name joiner shared by the design system components.
 * Keeps `className` composition consistent without adding a dependency.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}
