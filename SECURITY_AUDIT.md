# Security audit — Garhwali and Nepali learning website

**Date:** 2026-12-13 · **Scope:** the whole repository (`atul-dev/ap1`), its dependencies, build output,
CI configuration and GitHub hosting setup · **Method:** manual code review, plus the automated tools listed in
§10. Each tool was actually run unless the table says otherwise.

**Result:** no critical or high-severity issues were found in the application. CodeQL flagged one issue as
high by its rule's severity score, in a build-time report script that is never shipped (SEC-15). It was fixed.
In all, two medium, seven low, five informational and that one CodeQL finding were fixed. The remaining risks are listed in §11. Most of them come from limits of
GitHub Pages, or from repository settings this session could not change.

---

## 1. Architecture

| Item | Finding |
| --- | --- |
| Framework | React 19.3.1, TypeScript 7.0.2, React Router 7.18.7 |
| Build system | Vite 8.4.2, Tailwind CSS 4.3.5, vite-plugin-pwa 2.0.0 (Workbox 7.4.1) |
| Package manager | npm 10 with a committed `package-lock.json`; Node.js 22 |
| Dependencies | 6 runtime packages (React, React DOM, React Router, three self-hosted font packages); 507 packages in the full tree, all from `registry.npmjs.org` |
| Entry point | `index.html` → `src/main.tsx` → `src/App.tsx` |
| Routing | `HashRouter`. All routes are client-side (`#/lesson/…`), so the server only ever serves `index.html` and static files |
| Data storage | One `localStorage` key (`garhwali-course:v1`): XP, lesson scores, review schedule, streak and display settings. No cookies, no IndexedDB, no sessionStorage |
| Network | One same-origin `fetch` of `audio/manifest.json`. No external APIs |
| Third-party services | None. No analytics, trackers, CDNs, web fonts from third parties or remote scripts |
| Authentication | None. There are no accounts |
| File upload | One: importing a progress backup (`.json`), which is read in the browser and never sent anywhere |
| User-generated content | None is shared. The only user input is the vocabulary search box, settings controls, quiz answers and the backup file |
| Environment variables | None at runtime. `SITE_BASE_PATH` (build-time, not secret) sets the redirect target in `404.html` |
| Course content | TypeScript data in `src/data/`, compiled into the bundle and rendered as React text nodes |
| Service worker | Workbox `generateSW`: precaches the app shell (16 files, ~890 KB) and caches audio files on first play |

**Static hosting suitability:** confirmed. There is no server code. Every feature (lessons, exercises, progress,
review, import and export) runs in the browser, so no functionality had to change for GitHub Pages.

### Attack surface

1. **Data the browser reads back:** `localStorage`, imported backup files, and the `storage` event from other tabs.
   All three are untrusted, because a user, an extension or a shared file can change them.
2. **The audio manifest** (`public/audio/manifest.json`). It is same-origin and controlled by whoever can push
   to the repository, but it is still parsed as data.
3. **Links to cited sources** (external, opened in a new tab).
4. **The vocabulary search box** (filters in memory only).
5. **Framing** of the site by another origin (clickjacking).
6. **Supply chain:** npm dependencies and GitHub Actions.
7. **Hosting:** GitHub Pages, which allows no custom response headers.

---

## 2. Dependencies

| Check | Result |
| --- | --- |
| `npm audit` (before) | **4 moderate**, all build-time only: `glob` ≤ 14.0.5 (GHSA-3g3m-2fjr-6pw4, GHSA-c6wh-w8c3-cv3g) and `minimatch` 7.0.0–11.0.7 (GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4), pulled in by `vite-plugin-pwa → workbox-build → glob` |
| `npm audit --omit=dev` | 0 vulnerabilities. Nothing vulnerable is shipped to users |
| Remediation | npm suggested `npm audit fix --force`, which would **downgrade** vite-plugin-pwa to 1.1.0. Instead, an `overrides` entry pins `glob` to `^15.0.3` (which brings `minimatch` 11.0.13). `workbox-build` only calls `globSync` with options that are unchanged in glob 15. The rebuilt site precaches exactly the same files |
| `npm audit` (after) | **0 vulnerabilities** |
| `npm outdated` | Nothing outdated |
| Install scripts | Only `esbuild` (`node install.js`, a well-known binary check) and `fsevents` (macOS only). The full test suite and build pass with `npm ci --ignore-scripts`, which CI now uses |
| Registry / confusion | Every package resolves from `registry.npmjs.org`. The package is `private: true` and has no scoped internal names, so there is no dependency-confusion target |
| Integrity | Every lockfile entry has an integrity hash, except 6 packages bundled inside the optional `@tailwindcss/oxide-wasm32-wasi` tarball (normal for bundled dependencies) |
| `npm audit signatures` | Not runnable locally (this environment cannot reach the Sigstore TUF host). **In CI: 388 packages have verified registry signatures and 165 have verified provenance attestations**, with no invalid signatures |
| Abandoned or unneeded packages | None found. All direct dependencies are actively maintained and used |

---

## 3. Frontend: XSS, DOM and URLs

| Check | Result |
| --- | --- |
| `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` | None in the source |
| `eval`, `new Function`, string `setTimeout`, dynamic `import()` | None |
| Rendering of content | All text, including Garhwali content, source titles and settings, is rendered as React text nodes, which escape HTML |
| Direct DOM work | The export download (`createElement('a')` with a blob URL) and the frame guard (`createElement` + `textContent`). Neither parses HTML |
| Search box | Value is used only for in-memory `includes()` matching. It is never put into the URL, HTML or a selector |
| URL parameters | `?mode=` and `?category=` on the practice page are compared against fixed values. Route ids are looked up in fixed tables, and unknown ids show the not-found page |
| Redirects | None take user input. `404.html` redirects to a fixed, build-time path that is validated against `^/([A-Za-z0-9._-]+/)*$` |
| External links | Only source citations. **Fixed:** they now pass through `safeExternalUrl()` (https only, no credentials; `javascript:`, `data:`, `http:` and protocol-relative URLs are dropped) and use `rel="noopener noreferrer"`. One source was `http:` and is now `https:` |

Lint rules now enforce this as errors: `no-eval`, `no-implied-eval`, `no-new-func`, `no-script-url`,
`react/no-danger`, `react/jsx-no-script-url`, `react/jsx-no-target-blank`. The CSP with Trusted Types (§6) adds a
browser-enforced second layer.

---

## 4. Local data

**What is stored:** learning progress and display preferences only. No names, emails, passwords, tokens or other
personal data are collected or stored.

| Problem found | Severity | Fix |
| --- | --- | --- |
| `hydrate()` merged stored or imported JSON into state with no type checks. A malformed or hostile backup could crash pages (for example `lessons: "x"`), keep arbitrary extra keys, or add unlimited entries | Medium | `hydrate()` is now a strict sanitizer. It rebuilds state field by field, type-checks and clamps every number, keeps only lesson, level, word and badge ids that exist in the course, accepts only `YYYY-MM-DD` activity keys (capped at ~10 years), and drops everything else |
| `__proto__` / `constructor` keys | Not exploitable before (`JSON.parse` creates own properties), but nothing stopped them | Unknown keys are now discarded. A test checks that `Object.prototype` is untouched |
| The `storage` event handler called `JSON.parse` without `try` | Low | Malformed values from other tabs or extensions are ignored |
| Import had no size limit and replaced progress without asking | Low | Files over 1 MB are refused before reading, and the user must confirm the replacement |
| Imported content | — | Only parsed as JSON and sanitized. Nothing in it is executed or rendered as HTML |

**Reset:** Settings → *Reset progress* (with confirmation) restores the initial state. **Manipulation:** anyone can edit
their own `localStorage` to give themselves XP. That has no security impact, because there is no server,
leaderboard or shared state.

---

## 5. Content

- Course content is TypeScript data, type-checked at build time and validated by `npm test` (ids, sources,
  confidence rules, Devanagari, lesson order, exercise answers). Invalid content fails the build, so it never
  reaches users.
- Content cannot inject HTML or script: it is only rendered as text, and the CSP blocks script execution anyway.
- **Audio manifest — fixed (Low):** entries are now validated at runtime. Each must have string ids, speaker and
  licence, and a `file` matching `audio/<folders>/<name>.(mp3|m4a|ogg|opus|wav)`. No `..`, absolute paths,
  schemes or query strings are allowed, so a bad entry cannot point outside the audio folder or off-site.
  `media-src 'self'` enforces the same in the browser.
- All assets (fonts, icons, audio) are self-hosted. There are no third-party scripts, trackers or analytics.

---

## 6. Browser security and headers on GitHub Pages

GitHub Pages does **not** let a site set its own HTTP response headers, and `_headers` or similar files have no
effect there. The protections that are possible have been applied, and the limits are documented below.

| Protection | Status on GitHub Pages |
| --- | --- |
| **Content-Security-Policy** | **Delivered as a `<meta>` tag** (added only to production builds, straight after `<meta charset>` and before any script): `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; media-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; require-trusted-types-for 'script'; trusted-types default; upgrade-insecure-requests`. There is **no** `unsafe-inline` or `unsafe-eval`, which was possible because the build has no inline scripts or styles |
| Trusted Types | Enforced. A single `default` policy (`src/security/trustedTypes.ts`) approves only same-origin `.js` script URLs, which the service-worker registration needs. HTML and script strings are always refused. A browser test checks that injected `<script>` and `onerror` handlers do not run |
| Meta-CSP limitations | A `<meta>` CSP cannot carry `frame-ancestors`, `report-uri`/`report-to` or `sandbox`. It applies only to the document that contains it (not to `sw.js` or raw asset responses), and only from the point it is parsed. It is **not equivalent** to a header |
| Frame protection (X-Frame-Options / `frame-ancestors`) | Not configurable. **Mitigation:** `main.tsx` refuses to start the app inside a frame and shows only a link that opens the site in its own window (browser-tested). This is a script-based guard and weaker than a header. It is acceptable here because the site has no account, payments or sensitive actions |
| Referrer-Policy | `<meta name="referrer" content="no-referrer">`, plus `noreferrer` on outbound links |
| Strict-Transport-Security / HTTPS | Set by GitHub. `*.github.io` is on the browser HSTS preload list and Pages redirects HTTP to HTTPS when "Enforce HTTPS" is on (the default for github.io). All asset URLs are relative, so there is no mixed content |
| X-Content-Type-Options, MIME types | Controlled by GitHub Pages and cannot be changed. Files use standard extensions, so they are served with correct MIME types |
| Permissions-Policy | Cannot be delivered via `<meta>`. The app requests no powerful features (camera, microphone, geolocation and so on) |

---

## 7. Secrets and information disclosure

| Check | Result |
| --- | --- |
| `detect-secrets` 1.5.0 on all tracked and untracked files and `dist/` | 7 hits, all false positives: 6 Workbox precache revision hashes in `sw.js`, and React DOM's list of input types (`password:!0`) in the bundle |
| Git history (`git log --all -p`) searched for keys, tokens, private keys, connection strings, AWS/GitHub/Slack/OpenAI key formats | None found |
| `.env`, `.pem`, `.key`, credential files ever committed | None |
| Personal data | The only email addresses in history are the commit co-author (`noreply@anthropic.com`) and a public npm maintainer address inside `package-lock.json`. No personal data about the site owner or users is in the repository or the build |
| Source maps | Not generated, so none are published. CI fails if any `.map` or `.env*` file appears in `dist/` |
| GitHub Actions secrets | The workflows use none. Only the automatic `GITHUB_TOKEN` is used, with least privilege |
| `gitleaks` | **Not run**: downloads from its GitHub releases are blocked in this environment. `detect-secrets` and the pattern searches were used instead. GitHub secret scanning and push protection are **enabled** on the repository |
| `.gitignore` | Now also ignores `.env`, `.env.*` (except `.env.example`), `*.pem`, `*.key`, coverage and test output |

---

## 8. GitHub repository and Actions

| Check | Finding |
| --- | --- |
| Visibility | Public. Nothing in the repository is sensitive |
| Default branch | `ccr-86e2686d-pvyfyv` (the only branch) |
| Branch protection | **None.** It could not be set from this session (the API returned 403). Recommended in §11 |
| Secret scanning / push protection | Enabled |
| Dependabot security updates | Disabled in settings. `.github/dependabot.yml` now opens weekly npm and Actions update PRs with a 7-day cooldown |
| Existing workflows | None before this audit |

**Workflows added:**

- `deploy.yml` — on push to the default branch: `npm ci --ignore-scripts`, `npm audit --audit-level=high`,
  `npm audit signatures`, lint (warnings fail), type-check, unit/content/security tests, production build,
  build-output checks, Playwright end-to-end tests against the production build served under a sub-path, then
  upload and deploy with the official `actions/upload-pages-artifact` and `actions/deploy-pages`. Pull requests
  run the verify job only and never deploy.
- `codeql.yml` — CodeQL `security-extended` analysis of JavaScript/TypeScript on push, pull request and weekly.
- `dependency-review.yml` — fails pull requests that add dependencies with high or critical advisories.

**Hardening:** workflow-level `permissions: contents: read`. Only the deploy job gets `pages: write` and
`id-token: write`, and only CodeQL gets `security-events: write`. Every action is a GitHub-owned action pinned to
a full commit SHA, with the version in a comment. `persist-credentials: false` is set on checkout.
`pull_request_target` is not used and no secrets are referenced. Deploys are limited to the default branch and
the `github-pages` environment. Concurrency is set so deployments cannot overlap.

**Linted with:** `actionlint` 1.7.12 (no errors) and `zizmor` 1.33.1 (no findings, including `--persona=pedantic`).

---

## 9. Static hosting

| Check | Result |
| --- | --- |
| Base path | Vite `base: './'`, so all asset, manifest, icon and service-worker URLs are relative and work under `https://atul-dev.github.io/ap1/` or any other path |
| Routing | `HashRouter`: deep links and refreshes on nested routes never request a missing file (browser-tested under `/ap1/`) |
| 404 handling | New script-free `404.html` (its own strict CSP) redirects unknown paths to the site root. The path is set by CI from the repository name and validated at build time |
| Service worker | Precaches only the app shell. Unused font subsets (Cyrillic, Greek, Vietnamese) and `404.html` are excluded, and duplicate precache entries were removed. `cleanupOutdatedCaches` removes old versions, and `autoUpdate` (`skipWaiting` + `clientsClaim`) moves users to new builds. Audio uses CacheFirst with an entry limit and `purgeOnQuotaError`. Nothing sensitive is cached, because there is nothing sensitive |
| Offline | Browser-tested: after one visit, the site reloads and navigates with the network off |

---

## 10. Testing and scanning that actually ran

| Tool | Result |
| --- | --- |
| `npm audit` (all and production) | 0 vulnerabilities after the fix |
| `detect-secrets` 1.5.0 | No real secrets (false positives explained in §7) |
| Git-history pattern search | No secrets |
| `oxlint` 1.97.0 with security rules, `--deny-warnings` | 0 warnings, 0 errors |
| TypeScript `tsc -b` | No errors |
| Vitest | **30 tests passed**: content integrity, exercise generation, progression and mastery, SRS, plus 9 security tests (hostile backups, prototype pollution, type confusion, oversize files, URL schemes, audio paths, Trusted Types policy) |
| Playwright on the production build under `/ap1/` | **20 tests passed**: every route with no console errors, internal link check, CSP present with no violations, script injection blocked, malformed import and corrupt storage handled, framing refused, `404.html` redirect, deep link and refresh, lesson flow, 80% mastery gate, level test unlocking, persistence after reload, export and reset, phone layout (no horizontal overflow), bottom navigation, lesson on a phone, offline reload |
| `actionlint`, `zizmor` | Clean |
| CodeQL 2.27.6 (`security-extended`, GitHub Actions) | Scanned 62/62 TypeScript files, 3 workflow files and `index.html`. **1 result**: `js/incomplete-sanitization` in `scripts/content-report.ts` (rule security-severity ≥ 7). Fixed (SEC-15). The workflow now prints every result and fails on any high or critical one |
| `npm audit signatures` (GitHub Actions) | 388 verified registry signatures, 165 verified attestations |
| Dependency Review | Runs on pull requests only. No pull request has been opened yet |
| `gitleaks`, Semgrep, OWASP ZAP | **Not run** (not available in this environment) |

### OWASP Top 10 (2021) relevance

| Category | Assessment |
| --- | --- |
| A01 Broken access control | No server or accounts. N/A |
| A02 Cryptographic failures | No sensitive data. HTTPS by GitHub Pages |
| A03 Injection (incl. XSS) | No HTML sinks, React escaping, strict CSP and Trusted Types |
| A04 Insecure design | Untrusted local data is now sanitized |
| A05 Security misconfiguration | Meta CSP and referrer policy. Header limits documented |
| A06 Vulnerable components | 0 known vulnerabilities. Dependabot, Dependency Review and CI audit added |
| A07 Identification and authentication failures | No authentication. N/A |
| A08 Software and data integrity failures | Lockfile integrity, `--ignore-scripts`, SHA-pinned actions, signature audit in CI, validated imports |
| A09 Logging and monitoring failures | Static site. CodeQL and GitHub secret scanning provide repository-level monitoring |
| A10 SSRF | No server. N/A |

---

## 10a. Update 2026-12-14: Nepali course and computer voice

Re-reviewed after adding a second course (Nepali) and text-to-speech. No new critical, high or medium issues.

| Area | Finding |
| --- | --- |
| Text-to-speech | Uses the browser's built-in Web Speech API (`speechSynthesis`). There is no network call from the app, no third-party script or service, and no API key. CSP is unchanged and needs no new source: speech synthesis is not governed by `connect-src`. Only course Devanagari from the bundled data is passed to `speak()`; the search box, imports and settings never reach it |
| Privacy | See R-6: online voices supplied by some browsers send the spoken text to their vendor. Disclosed in Settings; on-device voices are preferred |
| New settings | `course`, `speech` and `speechRate` are sanitised by `hydrate()` like every other field: unknown courses fall back to Garhwali, non-booleans to the default, and the rate is clamped to 0.5–1.2. Unit-tested with hostile values |
| Storage | Still one `localStorage` key holding progress and preferences only. No personal data |
| New content | Plain TypeScript data, rendered as text. `validateContent()` now also enforces that each course references only its own items, that Nepali items are in Devanagari and cite a Nepali source, and that each course has one level per number |
| Research script | `scripts/check-nepali-words.py` is a developer tool that is never shipped. It calls `curl` with an argument list (no shell), with URL-quoted words, a timeout and an identifying user agent, and writes Markdown from the cache |
| Scans re-run | `npm audit`: 0 vulnerabilities (no dependency was added). `detect-secrets` 1.5.0 on every changed and new file: no results. Sink search (`innerHTML`, `eval`, `new Function`, `document.write`): none. `oxlint --deny-warnings`: clean |
| Tests | Vitest **46 passed** (16 new: course separation, Nepali content rules, cross-course progress, settings sanitising, voice choice, romanisation). Playwright **29 passed** on the production build under `/ap1/` (9 new, with the speech engine replaced by a recorder: course switching, Nepali lesson flow, the exact Nepali voice, the Hindi fallback labelled approximate, Garhwali always approximate, no button without a voice, turning the voice off, listen and repeat; the phone layout test now also covers Nepali pages) |

Songs section (added later the same week): static data rendered as text, no new dependency, no embedded players or
third-party media. External links are only the cited Wikipedia sources, through the same `safeExternalUrl()` check.

---

## 11. Findings and remaining risks

### Fixed

| Id | Severity | Finding | Fix |
| --- | --- | --- | --- |
| SEC-01 | Medium | Stored and imported progress not validated (crash, unknown keys, unbounded growth) | Strict sanitizer `hydrate()` / `parseBackup()` + tests |
| SEC-02 | Medium | No Content Security Policy | Strict meta CSP + Trusted Types, browser-tested |
| SEC-03 | Low | Unguarded `JSON.parse` in the `storage` event handler | Guarded |
| SEC-04 | Low | Import without size limit or confirmation | 1 MB cap + confirmation |
| SEC-05 | Low | No clickjacking defence possible via headers | Frame guard |
| SEC-06 | Low | External link URLs not scheme-checked; one `http:` link | `safeExternalUrl()`, https link, explicit `noopener` |
| SEC-07 | Low | Audio manifest entries not validated | `safeAudioPath()` + runtime validation |
| SEC-08 | Low (npm: moderate) | `glob` / `minimatch` advisories in the build toolchain | `overrides` → glob 15.0.3 / minimatch 11.0.13 |
| SEC-09 | Low | No CI security gates; no dependency update automation | Workflows, Dependabot, Dependency Review, CodeQL |
| SEC-10 | Info | No referrer policy | `no-referrer` |
| SEC-11 | Info | Unknown paths fell through to GitHub's 404 page | Script-free `404.html` redirect |
| SEC-12 | Info | Duplicate precache entries; implicit cache cleanup | Deduplicated; explicit cleanup and quota handling |
| SEC-13 | Info | Export link revoked before download could start in some browsers | Delayed revoke |
| SEC-14 | Info | Lint did not enforce security rules or fail on warnings | Security rules as errors, `--deny-warnings` |
| SEC-16 | Low | Found on the live site: the service worker answered every navigation with the cached `index.html`, so a mistyped path (e.g. `/ap1/a/b`) showed a blank page (relative asset links resolved under the wrong folder) instead of the 404 redirect | `navigateFallbackAllowlist` limits the fallback to the app root; browser-tested. CodeQL flagged the first version of the pattern for escaping only `.` (not exploitable: the base path is validated); every metacharacter is now escaped |
| SEC-15 | Low (CodeQL rates the rule high) | `scripts/content-report.ts` escaped `\|` but not `\\` when writing Markdown tables, so crafted content could break table markup in the generated report. It is a build-time developer tool; nothing it touches reaches users | Escape backslashes first, then pipes and newlines. Found by CodeQL in CI |

### Remaining (accepted or needing the repository owner)

| Id | Severity | Risk | Recommendation |
| --- | --- | --- | --- |
| R-1 | Low | Headers cannot be set on GitHub Pages: no `frame-ancestors`, CSP reporting, Permissions-Policy or own `X-Content-Type-Options` | Accepted for a static learning site. If stronger headers are ever needed, put a CDN that can add headers (for example Cloudflare) in front of a custom domain |
| R-2 | Low | The default branch has no protection rules | Settings → Branches: require pull requests and the "Verify and deploy" and "CodeQL" checks before merging, and block force-pushes |
| R-3 | Low | Dependabot security updates disabled | Settings → Code security: enable Dependabot security updates |
| R-4 | Info | Progress in `localStorage` can be edited by the user | No impact: nothing is shared or trusted server-side |
| R-5 | Info | The default branch has an auto-generated name (`ccr-86e2686d-pvyfyv`) | Optionally rename it to `main` in Settings, then update the branch name in the three workflows |
| R-6 | Info | Some browsers offer *online* computer voices (for example Chrome's "Google" voices). With one of those, the browser sends the text being spoken to the vendor's speech service | Only course text is ever spoken, never anything the learner typed, and nothing personal. On-device voices are preferred whenever both exist. Settings explains this and lets the learner turn the voice off |
