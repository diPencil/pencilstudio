# Delivery Report: dependency-security-upgrade

Date: 2026-12-31 · Branch: `main`

## What Was Delivered

Resolved the vulnerability scanner findings (Hostinger scan / `pnpm audit`):

- Upgraded `next` and `eslint-config-next` from `15.5.28` to `15.5.31`
  (fixes runtime High/Moderate advisories: CVE-2026-154799, 154800, 154801,
  154808, 154798, 154807, 154809, 119346, 119347, 119348).
- Added `pnpm.overrides` for vulnerable transitive packages:
  - `cross-spawn` → `7.1.1` (CVE-2026-137199 critical, CVE-2026-137197/137198 high)
  - `js-yaml` → `4.3.3` (CVE-2026-162278 high)
  - `flatted` → `3.6.1` (GHSA-362p-2g6x-jg9, GHSA-2pmx-fqfh-7m9p)
  - `semver` → `6.3.2` / `7.8.6` (CVE-2026-137201 moderate)
  - `minimatch@>=7.0.0` → `11.0.31` (CVE-2026-118764, CVE-2026-140006 moderate)

`minimatch` 3.1.5 (eslint internals) is outside the affected range and was left unchanged.

## Verification

- `pnpm install` — lockfile updated (`+14 -13` packages).
- `pnpm audit` — `No known vulnerabilities found` (evidence: `evidence/pnpm-audit.log`).
- `pnpm run build` — exit code 0, all routes compiled/prerendered
  (evidence: `evidence/pnpm-build.log`).
- `pnpm run lint` — eslint runs with the overrides; fails on pre-existing repo
  findings (docs/tasks evidence `.cjs` files and other untouched files), not
  caused by this change. Next.js build does not run lint.

## Files Modified

- `package.json` — version bumps + overrides.
- `pnpm-lock.yaml` — regenerated.
- `docs/tasks/dependency-security-upgrade/**` — this report + evidence.
