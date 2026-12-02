import { test } from "@playwright/test";

/**
 * Full-stack critical flows (Step 7). These need a seeded environment
 * that CI does not have yet:
 *   - the ArcCoven server running against a test Postgres + Arc testnet
 *   - a Clerk TEST instance with a pre-made org + admin user
 *   - a funded test agent with a small policy ($50/day, $20/tx, $10 esc)
 * When that environment exists (E2E_FULL_STACK=1 + secrets), un-fixme
 * these and fill in the steps — the flows are specified below so the
 * work is mechanical. Until then they are skipped, loudly, not silently
 * absent. See e2e/README.md.
 */
test.describe("full-stack critical flows", () => {
  test.fixme("sign up and land on an empty dashboard", async () => {
    // 1. Complete Clerk test sign-up. 2. Create org. 3. Dashboard shows
    //    zero-state cards (no agents, no pending approvals).
  });

  test.fixme("register an agent and see it in the registry", async () => {
    // 1. Agents → Register Agent with the test address + caps.
    // 2. Row appears; Passport shows the policy read from chain.
  });

  test.fixme("payment above threshold escalates, approver approves, audit records it", async () => {
    // 1. Submit a $15 payment for the test agent (SDK or test harness).
    // 2. Approvals queue shows the request; approver approves (two-tap).
    // 3. Audit log shows approved-after-escalation with the tx hash.
  });

  test.fixme("payment above per-tx cap is blocked and audited", async () => {
    // 1. Submit a $25 payment (cap $20). 2. Outcome: blocked.
    // 3. Audit log shows the blocked row with the cap reason.
  });
});
