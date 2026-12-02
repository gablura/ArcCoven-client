# E2E tests

Run locally: `npm run build && npx playwright test` (the config starts
the production server itself), or against a running app:
`E2E_BASE_URL=http://localhost:3000 npx playwright test`.

## What runs today
`public-and-guards.spec.ts` — landing/features/about render, every
dashboard route redirects unauthenticated visitors to sign-in, and the
sign-in page renders. These run in CI on every PR (Chromium + a mobile
viewport project).

## What is specified but skipped
`full-stack.spec.ts` — sign-up, agent registration, escalate → approve →
audit, and the blocked-payment path, written as `test.fixme` with the
steps in comments. They need a seeded environment CI doesn't have yet:
ArcCoven server + test Postgres + Arc testnet, a Clerk **test** instance
with a pre-made org/admin, and a funded test agent ($50/day, $20/tx,
$10 escalation). Providing that environment is the unblock; the specs
then take an afternoon to fill in, not a redesign.

## Local verification note (Step 7)
In the dev sandbox, Chromium cannot reach localhost (the sandbox's
egress proxy intercepts it), so the specs were verified at the HTTP
layer instead: /, /features, /about, /sign-in return 200 and every
dashboard route 307-redirects to sign-in — exactly what the specs
assert in a browser. In CI (no such proxy) the browser specs run as
written. That HTTP pass also caught a real bug: the root metadata
still titled the site "Warden", fixed in app/layout.tsx in this step.
