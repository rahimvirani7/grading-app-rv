import type { NextConfig } from 'next';

/**
 * This application is deployed as a fully static site (e.g. GitHub Pages),
 * so we use Next.js static export. No server runtime, API routes, or
 * server-only features are used.
 *
 * `basePath` / `assetPrefix` can be supplied through an environment variable
 * so the same build can be served from a repository sub-path on GitHub Pages
 * (e.g. https://user.github.io/grading-app-rv) without code changes.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  // Explicit so React DevTools reliably exposes component "view source" jumps
  // during development, which pairs with the data-testid hooks for locating
  // the exact component/line when adjusting styles.
  reactStrictMode: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    // next/image optimization requires a server; disable it for static export.
    unoptimized: true,
  },
  trailingSlash: true,
  // Don't generate AGENTS.md for AI coding agents.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
