<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Current status (2026-12-02)
- Dashboard for ArcCoven (testnet). Step 0 of the execution order (docs &
  repo hygiene) is done on branch `step-0-docs-hygiene`: real README,
  `.env.example` added, Warden → ArcCoven rename completed for copy,
  metadata, package name, and code identifiers (`lib/arccoven-api.ts`,
  `useArcCovenClient`, `ArcCovenOrg`, `ArcCovenApiError`).
- Remaining legacy names (storage keys) are listed in the server repo's
  AGENTS.md rename inventory — do not rename them casually.
- `proxy.ts` is the Next.js 16 route-protection file (formerly middleware).
