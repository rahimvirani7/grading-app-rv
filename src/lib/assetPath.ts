/**
 * Resolve a path to a static asset under /public, accounting for a possible
 * GitHub Pages base path.
 *
 * When the site is served from a repository sub-path (e.g.
 * https://user.github.io/grading-app-rv), `NEXT_PUBLIC_BASE_PATH` is set at
 * build time and must be prefixed to static asset URLs that are referenced
 * directly (e.g. in <img src> / CSS background), since those do not go through
 * next/link or next/image rewriting.
 *
 * Usage: assetPath('/images/coins/morgan-obverse.svg')
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function assetPath(path: string): string {
  if (!path) return path;
  // Leave absolute URLs untouched.
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
