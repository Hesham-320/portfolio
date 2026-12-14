/**
 * When the site is served from a sub-path (e.g. GitHub Pages project pages at
 * /repo-name/), BASE_PATH is set at build time and every local URL goes through
 * `withBase`. On a root-served host it stays empty and nothing changes.
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBase(path: string): string {
  if (!path) return BASE || "/";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:") ||
    path.startsWith("#")
  ) {
    return path;
  }
  return `${BASE}${path.startsWith("/") ? "" : "/"}${path}`;
}
