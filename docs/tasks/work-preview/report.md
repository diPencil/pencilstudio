# Work preview

## Outcome and scope
Protect the work index, alias, categories and project pages before returning the portfolio. Keep visitors on the current page when possible. Direct visits return to the home page with an access prompt. The white dialog uses PENCIL styling and English or formal Arabic copy. It accepts a four-digit password and submits automatically. An idle dialog closes after 60 seconds. Three failed attempts switch the timer to a one-minute cooldown, then start a fresh entry period.

## Implementation and limitations
The server verifies a derived password value and issues an HttpOnly cookie with a one-hour browser lifetime. The cookie is reusable until the verifier changes. The gate is temporary. It does not protect public assets or teasers and has no separate invitation flow. The server counts failures per client address in process memory. A trusted reverse proxy must set the address. Shared addresses can share a limit, restarts reset it, and multiple instances need shared storage for coordinated throttling. Incomplete failure counts expire after one idle hour. WORK_PREVIEW_PUBLIC=true enables public access on rebuild. No deployment performed.

## Verification
See evidence/status.txt for initial context, workgate.log for the first automatic entry pass, check.cjs and otp.log for the Edge scenario, types.log and lint.log for scoped checks, and gate.log for governance. Tests use the local development server and a TEST_PIN supplied at runtime. No production build or deployment test.

## Edge follow-up
The initial combined Edge run timed out waiting for error feedback on the heavy homepage. A first isolated retry timed out waiting for the editable state. The final focused run on the contact route (retry.cjs, edge-test.log) used timed polling and passed, including reopening during lockout, automatic entry with Arabic digits after the real cooldown, protected routes and cookie removal. See edge.png for the fourth slot and cooldown.png for the lockout. The full homepage scenario was not reverified end to end in Edge.
