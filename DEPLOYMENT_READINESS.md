# Deployment readiness — GitHub Pages

**Date:** 2026-12-13, updated 2026-12-14 for the Nepali course and computer voice · **Target:** `https://atul-dev.github.io/ap1/` · **Details:** [`SECURITY_AUDIT.md`](SECURITY_AUDIT.md)

## Mandatory gate

| # | Condition | Status | Evidence |
| --- | --- | --- | --- |
| 1 | No unresolved critical vulnerabilities | ✅ Pass | None found. `npm audit`: 0 |
| 2 | No unresolved high-severity vulnerabilities | ✅ Pass | None found. `npm audit --audit-level=high` passes |
| 3 | No exposed secrets | ✅ Pass | `detect-secrets` and history search found none. No secrets are used anywhere |
| 4 | Production build succeeds | ✅ Pass | `npm run build`: 16 precached files, ~1.0 MB, no source maps |
| 5 | TypeScript checks pass | ✅ Pass | `tsc -b`: no errors |
| 6 | Core functionality works | ✅ Pass | 46 unit and 29 browser tests on the production build served under `/ap1/` (both courses, the computer voice with a stubbed speech engine, phone layout) |
| 7 | GitHub Actions workflow is secure | ✅ Pass | Least-privilege permissions, SHA-pinned official actions, no `pull_request_target`, no secrets. `actionlint` and `zizmor` are clean |
| 8 | Repository contains no sensitive information | ✅ Pass | See audit §7 |
| 9 | Static hosting compatibility confirmed | ✅ Pass | Relative base, hash routing, `404.html`, offline reload. All tested under a sub-path |
| 10 | No known deployment-breaking defects | ✅ Pass | None known in the code. See "Deployment prerequisite" below |

## Security status

**PASS.** 15 findings were fixed: 2 medium, 8 low (one of them rated high by CodeQL's rule, in a build-time script) and 5 informational. No critical or high-severity issue remains in the application.

## Remaining risks

These are all low or informational. Details are in `SECURITY_AUDIT.md` §11.

- GitHub Pages cannot send custom headers. The CSP is delivered via `<meta>` (no `frame-ancestors` or reporting), and clickjacking is handled by a script-based frame guard.
- The default branch has no protection rules, and Dependabot security updates are off. Both are owner settings this session could not change.
- Some browsers' online computer voices send the spoken course text to the browser vendor (R-6). It is disclosed in Settings and can be turned off.
- CodeQL found one issue in a build-time script (fixed, SEC-15). It now reports 0 results, and any future high or critical result fails CI.

## Build and test status (local)

Re-run on 2026-12-14 after adding the Nepali course and text-to-speech. No dependency was added; see `SECURITY_AUDIT.md` §10a.

| Step | Result |
| --- | --- |
| `npm audit --audit-level=high` | 0 vulnerabilities |
| `npm run lint` (`--deny-warnings`) | 0 warnings |
| `tsc -b` | Pass |
| `npm test` | 46 / 46 passed |
| `npm run build` | Pass |
| `npm run test:e2e` | 29 / 29 passed |

## Deployment prerequisite

GitHub Pages must be switched on once by the repository owner: **Settings → Pages → Build and deployment →
Source: GitHub Actions**. This session's GitHub access blocks the Pages settings API, so it could not do this
step itself.

## Decision

**Approved for deployment.** All ten mandatory conditions pass. The remaining risks are low or informational,
documented, and come from hosting limits or owner-only settings, not from defects in the application.

## CI results (GitHub Actions)

| Run | Commit | Verify job (audit, signatures, lint, types, tests, e2e, build) | CodeQL | Deploy |
| --- | --- | --- | --- | --- |
| 49149834813 / 49149834800 | `d564649` | ✅ success | ✅ success | ❌ Pages not enabled |
| 49150565596 / 49150565608 | `e48e67c` | ✅ success | ❌ 1 result, gate failed (SEC-15) | ❌ Pages not enabled |
| 49150775354 | `6a6f578` | ✅ success | ✅ 0 results | ❌ Pages not enabled |
| 49236954678 / 49236954615 | `7e0e76e` (Nepali + computer voice) | ✅ success | ✅ success | ❌ Pages not enabled |

In CI, `npm audit` found 0 vulnerabilities; 388 packages have verified registry signatures and 165 have verified
attestations; the 30 unit and 20 browser tests passed.

## Deployment record

**Status: BLOCKED. Not deployed.**

The deploy job reaches GitHub's official `actions/deploy-pages` step with a verified artifact. It then fails with:

```
Creating Pages deployment failed — HttpError: Not Found
Ensure GitHub Pages has been enabled: https://github.com/atul-dev/ap1/settings/pages
```

The repository has `has_pages: false`. Turning Pages on is a repository-settings change. This session's GitHub
access refuses that API (`403 Access to this GitHub API path is not permitted through this proxy`), the same
restriction that blocked renaming the repository. Working around it, for example with a personal access token
stored as a secret, would weaken the least-privilege design, so that was not done.

**To finish the deployment (owner, about a minute):**

1. Open **https://github.com/atul-dev/ap1/settings/pages**.
2. Under *Build and deployment → Source*, choose **GitHub Actions**. Nothing else needs changing.
3. Open the latest *Verify and deploy* run in the **Actions** tab and click **Re-run failed jobs**, or push any commit.

The site will then be at **https://atul-dev.github.io/ap1/**. Nothing in the code needs to change.
