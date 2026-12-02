# ArcCoven Client

Next.js dashboard for **ArcCoven**, the governance and visibility layer for AI
agents that spend USDC autonomously on Circle's Arc chain. Humans use this
app to register agents, set spending policies, approve or reject escalated
payments, and read the full audit trail. The API lives in
[ArcCoven-server](https://github.com/gablura/ArcCoven-server); the smart
contracts (SpendGuard, PolicyRegistry, AuditLog) live in that repo under
`contracts/`.

## Stack

- **Next.js 16** (App Router) + React 19 + TypeScript
- **Clerk** for human sign-in, organizations, and roles
- **Circle** developer-controlled / embedded wallets
- Server state and live updates come from the ArcCoven API over REST +
  WebSocket (see `lib/arccoven-api.ts`)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

The API server must be running (default `http://localhost:4000`) — see the
server repo's README for its setup.

## Environment variables

Full list with comments in [`.env.example`](.env.example):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the ArcCoven API the browser talks to |
| `BACKEND_URL` | Server-side base URL of the API (used by route handlers / server components) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key for sign-in |

## Layout

```
app/
├── (public)/     Landing, features, about pages
├── (app)/        Protected dashboard: agents, approvals, audit, flow view
└── sign-in/      Clerk sign-in
features/         agent-registry, approval-inbox, audit-log, auth, dashboard, flow-view, landing, org
components/       Shared UI (incl. Clerk + theme providers)
lib/              API client (arccoven-api.ts), session helpers
proxy.ts          Route protection (Next.js 16 proxy, formerly middleware)
```

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Notes

- **Branding:** the project was originally named "Warden". A few internal
  names deliberately keep the old word — browser storage keys
  (`warden-theme`, `warden_api_key`, `warden_user`, `warden_api_session`) —
  because renaming them would silently reset saved themes and signed-in
  sessions. They are tracked in the server repo's `AGENTS.md` rename
  inventory.
- **Decisions** are recorded as ADRs in the server repo under `docs/adr/`.
