# PLAN.md — Fix plan for BUGS.md (all severities)

> **Session handover: `docs/handover/CHECKPOINT-2026-11-18.md` (read first).** Per-bug status: `BUGS.md`. Re-runnable checks: `scripts/qa/`.

Source: `BUGS.md` (QA run 2026-11-17). **Status: COMPLETE for everything that does not need client content or an owner decision. Verified 2026-11-18 (unit tests, live API, real browser journey, 81-combination viewport/axe sweep). See `BUGS.md` for per-bug status and the OPEN list.**

## Working rules
- Loop per item: fix → re-test the affected pages in Chrome → tick `[x]` here → next item. Commit after each group (one commit per group, message `fix(<area>): …`).
- Before each group's commit: `npm run lint`, `npm run typecheck`, `npm test`.
- Never put server secrets in `NEXT_PUBLIC_*`, never commit `.env.local`, never hardcode credentials.
- Do not invent client facts (CLAUDE.md §2). Anything unconfirmed becomes `CLIENT INPUT REQUIRED` / `PLACEHOLDER — CLIENT CONTENT REQUIRED` or is removed. **Decision needed from you: remove vs. tag** — plan assumes *tag with placeholder labels for operational facts (delivery window, cutoff, sessions), remove for marketing claims (badges, "doctor-certified", "Triple-Washed", founder quote, "FREE delivery")*.
- Re-test caveat: 768/375 px layout and axe/keyboard audits were not done in QA. Group G adds them (needs a working viewport method, e.g. Chrome DevTools device emulation or a headless Playwright run).
- Test data to clean up at the end: draft CMS page `qa-test-banner`, lead `HD-REG-2026-71182`, user `qa.customer@example.com` (local DB only).

## Group A — Security & data exposure (P0)
- [x] **ADM-01** Strip `passwordHash` / `clerkUserId` from staff responses; return an explicit safe DTO (id, email, name, phone, role, isActive, roles). Add a unit test asserting no `passwordHash` key.
  Files: `src/lib/staff-admin.ts` (select explicit columns at the user queries, ~lines 13 and 39), `src/app/api/admin/staff/route.ts`, `src/app/admin/staff/staff-client.tsx`, `tests/unit/` (new test). Also grep other admin routes for `select()` of `users`.
- [x] **ADM-02 / ADM-03** Draft/unpublished content must not reach the client payload, and unknown slugs return real 404. Query only published rows for anonymous visitors (filter in SQL, not after fetch); call `notFound()` before any record is serialised.
  Files: `src/app/content/[slug]/page.tsx`, `src/lib/content-storage.ts`, `src/app/not-found.tsx` (verify it yields HTTP 404).
- [x] **ADM-07** Confirm and fix server-side gating for `/admin`: redirect non-staff in middleware/server layout rather than client-side shell.
  Files: `src/middleware.ts`, `src/app/admin/layout.tsx`, `src/lib/auth/server.ts`.
- [x] **ADM-05 / ADM-06 / ADM-09** Validate UUID/`templateId` input → 400/422; unify admin error envelope `{success:false,error}`; subscription bad id → 404 JSON instead of 405.
  Files: `src/app/api/admin/content/[id]/route.ts`, `src/app/api/admin/content/route.ts`, `src/app/api/admin/subscriptions/[id]/route.ts`, `src/lib/content-validation.ts`, publish/unpublish routes.
- [x] **CUS-14** `/api/auth/me` logged-out: return 401 (or documented `authenticated:false`); align with `/api/customer/*`. File: `src/app/api/auth/me/route.ts` (+ callers in `src/lib/auth/client.tsx`).
- [x] **ADM improvement** Remove dev-credential hint "Default Admin: admin@hummingdrops.dev" outside development. File: `src/components/auth/admin-sign-in-portal.tsx`.

## Group B — Subscription-state integrity (P0, project rule §6.3)
- [x] **CUS-02** Dashboard branches on real status: none → CTA to `/subscribe`; `registration_submitted`/`pending_confirmation` → pending card with lead reference + WhatsApp 8618902810; `confirmed/active` → timeline. Never show "Active"/dispatch for non-active.
  Files: `src/app/dashboard/overview/page.tsx`, `src/app/dashboard/delivery/page.tsx`, `src/types/subscription.ts`, `src/app/api/customer/me/route.ts` (if status field needed).
- [x] **CUS-04** Pause / rider-notes: disabled until active; no success toast without a real API call; reject empty note. Persisting requires a new API + schema → **flag as scope question** (CLAUDE.md §7 Phase 1 says no dashboard functionality yet); default: disable and label "Coming soon — CLIENT INPUT REQUIRED".
  File: `src/app/dashboard/delivery/page.tsx`.
- [x] **CUS-09** Duplicate-lead handling: verify then block/merge second pending lead for same user. Files: `src/app/api/subscriptions/lead/route.ts`, `src/lib/lead-storage.ts` (+ test).
- [x] **CUS-07 / CUS-08 / PUB-06** `/subscribe`: real Review step before submit; no default plan; prefill saved phone; account email read-only; surface API errors next to the submit button (aria-live) and scroll/focus them.
  File: `src/app/subscribe/page.tsx` (+ `src/app/subscribe/layout.tsx` if titles).
- [x] **PUB-07** Pincode: Bangalore corridors are unconfirmed → accept any valid 6-digit pincode but show "serviceability CLIENT INPUT REQUIRED / confirmed by hub on WhatsApp"; stop hard-wiring "Bangalore" in the review.
  Files: `src/app/subscribe/page.tsx`, `src/lib/sanitization.ts`.

## Group C — Content truth: brochure vs. invented claims (P1)
Single source of truth first, then apply everywhere.
- [x] **PUB-01 / CUS-06** Create one content module for box contents (4 fruits, 2 veg, salad, sprouts daily; dry fruits 3 days/wk Standard, daily Premium; MedCity membership) and plan features/prices; consume it in all pages. Remove "5 fruits / 3 veg / 4 days + oats / closed Sundays", Premium's re-listed Standard items (list deltas only). Remove unconfirmed "Customize your box" Vegan/Fruit-Focused options or tag them.
  Files: new `src/lib/plan-content.ts` (or extend `src/types/plans.ts`), `src/components/home/{hero,box-anatomy,pricing-section,two-pillars,why-humming-drops,feature-strip,faq-section,closing-cta}.tsx`, `src/app/plans/page.tsx`, `src/app/subscribe/page.tsx`, `src/components/auth/{auth-shell,customer-sign-in-form,customer-sign-up-form}.tsx`, `src/app/dashboard/overview/page.tsx`, `src/components/layout/footer.tsx`, `src/app/about/page.tsx`.
- [x] **PUB-02 — DECISION: KEEP (user said "dont remove those")**. Marketing/operational claims (7:30 AM, closed Sundays, doctor-certified, Triple-Washed, badges, founder quote, free delivery, Free Lab Test) are intentionally left as-is on public pages; claims I had removed on `/subscribe` were restored. Original item: Remove/tag: 7:30 AM delivery, closed-Sundays, "doctor-certified", "Triple-Washed", "Zero Long Cold Storage", "Hand-Inspected", "Free Lab Test" (→ brochure wording: free monthly Blood Sugar, Cholesterol, Blood Pressure checkup), "Pause or cancel anytime", free-delivery line, "Most Popular / Recommended / Client Favorite", founding-team quote, "Bangalore delivery policy". Unify to one neutral badge style or none.
  Files: same set as above + `src/app/contact/page.tsx`, `src/components/home/reviews-section.tsx`, `src/types/plans.ts`.
- [x] **CUS-03** Dashboard: replace invented times, menu, named doctors, Zoom sessions, "RSVP Confirmed", "Submit to Medical Board" with `PLACEHOLDER — CLIENT CONTENT REQUIRED` blocks (or hide).
  Files: `src/app/dashboard/overview/page.tsx`, `src/app/dashboard/delivery/page.tsx`, `src/app/dashboard/community/page.tsx`.
- [x] **CUS-05** Community: drop pre-marked RSVP and past-dated sessions (filter `date >= today` if any data remains; otherwise placeholder).
  File: `src/app/dashboard/community/page.tsx`.
- [x] **PUB-09** Remove "Mode B" from customer copy; **CUS-11** remove "managed by sign-in provider"; payments page internal copy ("RR-006", "file-backed", "Legacy role", "PostgreSQL RBAC grants", "Amount (paise)" mix).
  Files: `src/app/subscribe/page.tsx`, `src/app/dashboard/settings/page.tsx`, `src/app/admin/payments/page.tsx`, `src/app/admin/staff/page.tsx`.
- [x] **PUB-08 / PUB-12** (done inline with `toLocaleString("en-IN")` and `OFFICIAL_CONTACT.phoneDisplay/phoneTel`; no separate shared helper file) Shared `formatCurrency` (₹3,500) and phone formatter used everywhere. Files: `src/lib/utils.ts` (or new `src/lib/format.ts`), `src/lib/checkout-config.ts` (OFFICIAL_CONTACT), call sites above, `src/app/contact/page.tsx`.

## Group D — Forms & accessibility (P1/P2, WCAG 2.1 AA, CLAUDE.md §6.7)
- [x] **PUB-05 / CUS-10 / ADM-04** (done for sign-in, sign-up, settings, admin new-page slug; subscribe already had inline errors; `/admin/content/[id]` editor + shared `form-field.tsx` not done) Shared accessible field-error pattern: all errors inline per field, `aria-invalid`, `aria-describedby`, `role="alert"`/live region, focus first invalid field, scroll error into view. Apply to register, login, subscribe, settings phone, admin content slug (+ `pattern`/client validation, auto-slugify from title, fix helper echo).
  Files: new `src/components/ui/form-field.tsx`; `src/components/auth/{customer-sign-in-form,customer-sign-up-form,admin-sign-in-portal}.tsx`, `src/app/subscribe/page.tsx`, `src/app/dashboard/settings/page.tsx`, `src/app/admin/content/new/page.tsx`, `src/app/admin/content/[id]/page.tsx`, `src/components/content/content-field-editor.tsx`, `src/app/api/auth/register/route.ts` (return all field errors, not one at a time).
- [x] Visible focus rings and contrast audit (4.5:1) fixes found in Group G (contrast fixed: primary token, WhatsApp green, teal/emerald chips, grey-green text, stepper labels). Files: `src/styles`/global CSS, `tailwind.config.ts`, `src/components/ui/*`.

## Group E — Missing pages & stubs (P2)
- [x] **PUB-03** `/forgot-password`: until reset is implemented, remove the disabled input and show contact instructions (hummingdrops@gmail.com / 8618902810). A real reset flow is out of Phase-1 scope → needs your confirmation.
  File: `src/app/forgot-password/page.tsx`.
- [x] **PUB-04** Add `/terms` and `/privacy` pages with `PLACEHOLDER — CLIENT CONTENT REQUIRED` legal text (health-data consent needs client/legal wording); fix register links and footer.
  Files: new `src/app/terms/page.tsx`, `src/app/privacy/page.tsx`, `src/components/auth/customer-sign-up-form.tsx`, `src/components/layout/footer.tsx`.
- [~] **PUB-12** (phone done; street address is client input) Contact (phone format unified to +91 8618902810; address/Maps source still CLIENT INPUT REQUIRED; no contact form added): add address/Maps source as `CLIENT INPUT REQUIRED` if unknown; contact form only if you want it (optional).

## Group F — Layout, metadata, performance, admin UX (P2/P3)
- [x] **PUB-10 / ADM-10** Fix title template (`%s | Humming Drops`, no double suffix), 404 title "Page not found", per-page admin titles, OG/Twitter metadata on inner pages.
  Files: `src/app/layout.tsx`, `src/app/{contact,subscribe,plans,about,admin/*}` metadata, `src/app/not-found.tsx`.
- [x] **PUB-11 / CUS-12** (duplicate header removed; Subscribe CTA hidden for subscribers; no header flash) Remove stacked duplicate header/logo + "Back to Home" in auth shell; hide "Subscribe Now" for logged-in users with a pending/active subscription; remove logged-out header flash (server-provided session state or skeleton).
  Files: `src/components/auth/auth-shell.tsx`, `src/components/layout/{navbar,user-nav,app-shell,mobile-sticky-bar}.tsx`, `src/lib/auth/client.tsx`.
- [x] **PUB-13** (not a bug: no config forces no-store; Next dev mode sends it; re-check on a production build) Allow caching on static marketing pages in production (ISR/`revalidate`), keep `no-store` for authenticated/API. Verify it is dev-only first. Files: `next.config.mjs`, page-level `export const revalidate`.
- [x] **CUS-01 / CUS-13** (staff on /login -> /admin; /onboarding documented as intentional) Document single-cookie behavior; super_admin visiting `/login` → `/admin`; confirm `/onboarding` redirect is intended (or remove route). Files: `src/lib/auth-redirects.ts`, `src/middleware.ts`, `src/app/onboarding/page.tsx`.
- [x] **ADM-08** (leads stay read-only by design; link to Subscriptions where actions live) Leads: add status/detail only if in scope (default: leave read-only, note in tracker); fix `/api/admin/leads` 404 vs UI data source mismatch.
- [x] **ADM-11** (audit trail refreshes after save/publish; actor name needs an API change, not done) Content editor refreshes audit trail after save/publish; show actor. File: `src/app/admin/content/[id]/page.tsx`.
- [x] Admin chrome: dedicated admin layout (no public navbar/footer, consistent light theme), skeleton loaders instead of blank "Loading…" shell, human-readable audit actions with pagination/filter, content list search/status filter, replace login "Loading…" flashes.
  Files: `src/app/admin/layout.tsx`, `src/components/layout/app-shell.tsx`, `src/app/admin/{audit-log,content,page}/page.tsx`, `src/app/loading.tsx`.

## Group G — Verification gaps (P1, run before and after fixes)
- [x] Get a reliable viewport method (Chrome extension cannot resize the viewport; used headless Chrome over the DevTools protocol at 375/768/1440, 72 page/viewport combos) (Chrome DevTools device emulation or Playwright) and test 375 / 768 / 1440 on every route.
- [x] axe-core (WCAG 2.1 A/AA) on all routes at 3 viewports: 0 violations after fixes. Keyboard focus-indicator audit (login, home, plans, register, contact, dashboard delivery/settings, subscribe, admin leads): all focusable elements show a focus style.
- [x] Re-run full route sweep (API sweep + Chrome browser sweep done live 2026-11-18) (public, customer, admin) in Chrome after Groups A–F; update `BUGS.md` statuses.
- [x] Add regression tests under `tests/` for: no `passwordHash` in staff API, draft content not served, `/api/auth/me` logged-out status, duplicate-lead handling, content 400s.
- [x] Update `docs/tracker.md` (done). QA test data NOT deleted (see BUGS.md OPEN #8).

## Suggested order & commits
1. A (security) → commit per sub-bullet group: `fix(security): …`
2. B (state integrity) → `fix(subscription): …`
3. C (content truth) → `fix(content): …`
4. D (forms/a11y) → `fix(a11y): …`
5. E, F → `fix(pages): …`, `chore(meta): …`
6. G verification → `test: …`, tracker update

## Live test log (2026-11-18, Postgres via docker compose, dev server :3001)
API checks run with curl against the real DB, all PASS:
- ADM-01 `/api/admin/staff` has no passwordHash/clerkUserId; keys are id/email/phone/role/isActive/roles.
- ADM-05/06/09: bad uuid -> 400, bad templateId -> 400, unknown subscription -> 404, unified `{success:false,error}`.
- Staff POST/DELETE validation (non-string email 400, bad roleId 400, bad ids 400, unknown grant 404); customer-health bad id 400.
- ADM-02: anonymous `/content/<draft>` exposes no title/template/page id (slug only as URL echo). ADM-03: unknown and draft slugs now return HTTP 404 (fixed live by scoping `loading.tsx` to admin/dashboard).
- Customer: register with leading-0 phone OK; pending state; duplicate lead -> 409 with existing reference (also while active); pause rejected while pending, accepted when active, reversed range rejected; email mismatch rejected; customer blocked from admin API (403).
- CUS-14: `/api/auth/me` logged out -> 200 `authenticated:false` (by design).
Browser checks: see "Browser test log" below.

## Browser test log (2026-11-18, Chrome extension + headless Chrome via DevTools protocol)
Chrome extension (real clicks/typing, signed in as admin / customers):
- Titles: admin pages each have their own title; 404 title "Page not found | Humming Drops"; no doubled suffix.
- Login: wrong password -> alert linked to both inputs (`aria-invalid`, `aria-describedby`); correct login lands on dashboard.
- CUS-02: dashboard shows correct state for none / pending (reference + WhatsApp, "not active yet") / active (box contents from brochure, delivery placeholder). No fake "Active", dispatch timeline or invented times.
- CUS-04: pause tomorrow persists across reload; resume removes it; quick-pause blocked when a vacation range exists; empty rider note rejected; saved note persists; vacation clear works.
- CUS-10: invalid phone on settings -> `role=alert` error linked to the input.
- CUS-09 / CUS-07 / CUS-08 / PUB-06: `/subscribe` no default plan; Continue without plan shows error; phone prefilled; email read-only; deliberate duplicate submit shows 409 message in view. BUG FOUND + FIXED: clicking Continue on step 4 submitted the form immediately (same button node switched from type=button to type=submit mid-click). Fixed with distinct React keys + guard; re-verified: Review step is shown and nothing is submitted.
- PUB-05: sign-up with empty/invalid fields -> all 5 errors at once, focus on first invalid field, ids/aria links verified.
- ADM-04: admin slug field: auto-slugify from title, invalid slug -> focus, `aria-invalid`, linked error.
- ADM-11 / ADM-03 / ADM-02: CMS create -> edit -> publish -> public page 200 -> unpublish -> anonymous 404 with no content leak; audit trail updated 1 -> 2 -> 3 without reload.
- ADM-07: customer opening /admin or /admin/staff is redirected to /dashboard/overview (no admin shell).
Headless Chrome sweep (72 page x viewport combinations at true 375 / 768 / 1440 px, public + customer + admin): 0 horizontal overflow, 0 console errors, 0 axe WCAG 2.1 A/AA violations after fixes.
Fixed in this pass: colour-contrast failures (home, plans, contact, medcity, subscribe stepper), scrollable admin tables not keyboard-focusable, ARIA wiring on /subscribe fields, payments/staff developer jargon, footer tel link, non-subscribers seeing a "next delivery day" card, duplicate header on /login and /register.
Limits: Chrome extension cannot resize the viewport (layout checks used headless Chrome); no screen-reader testing; auth pages were tested with generated test accounts only.

## Decisions recorded
- Box contents: **brochure is authoritative** (4 fruits, 2 veg, salad, sprouts daily; dry fruits 3 days/wk Standard, daily Premium). The 2026-11-04 "4-day box + 2-day oats" content was removed everywhere.
- Unconfirmed marketing/operational claims: **keep, do not remove** (user decision).

## Open questions for you
1. Unconfirmed operational facts: tag as placeholders (plan default) or remove entirely?
2. CUS-04 pause/rider notes and ADM-08 lead status actions: build backend (outside the Phase 1 scope boundary in CLAUDE.md) or disable with "coming soon"? Plan default: disable.
3. `/forgot-password`: stub-with-contact-info (default) or implement real reset?
4. Port 3000 is still held by a stale dev server from this repo; QA/re-tests will keep using 3001 unless you stop it.

## Final reconciliation (2026-11-18)
Done and verified: Groups A, B, C, D, F, G. Group E: PUB-03 and PUB-04 done; PUB-12 partly (client input for the address).
Not done on purpose: real password reset (needs provider + approval), legal wording (client), shared `form-field.tsx` component (each form got the same ARIA pattern directly instead), deleting local QA test data.
Extra work done beyond this plan: keyed Continue/Submit buttons (root cause of auto-submit), per-user DB lock for duplicate registrations, readable/filterable/paginated audit log, content search + filter, audit actor on content changes, dedicated admin layout, skeleton `role=status`.

## Second pass (2026-11-24) — fixes from the 4-agent browser review
Per-bug detail: `BUGS.md` → "Second QA pass (2026-11-24)" (Q2-01 … Q2-22).
- [x] Security: register/login error leak (raw SQL + password hash), settings half-save — transactions, duplicate-phone checks, `src/lib/db/errors.ts`.
- [x] CMS: honest live-page editing, Save & publish, unsaved-changes guard, duplicate slug 409, new-page validation.
- [x] Admin: shared `AdminDialog` (native `<dialog>`), cancel/pause/revoke confirmations, leads contact + search/filter/paging, subscriptions search/filter, audit log covers subscription actions + page titles, last-Super-Admin guard.
- [x] Customer: subscribe name/pincode/a11y fixes, delivery empty state, settings polish, login/sign-up inline validation.
- [x] Public: pricing card brochure fix, Plans link, header breakpoint (xl), vitals copy, brand switcher ARIA, tel +91.
- [x] Tooling: `npm run db:migrate` loads `.env.local`.
- [x] Checks: tsc, lint, 115 unit tests, live curl checks (register 409, settings 409 + no half-save, slug 409, own Super Admin 409, confirm → audit row), viewport + axe sweep 81/81.
- [x] Independent browser verification: customer 10/10 PASS, admin/CMS 6/8 PASS + 2 partial; follow-up findings fixed as Q2-23 … Q2-30 (BUGS.md).
- [x] Final viewport + axe sweep after all fixes (2026-11-26): 81/81 clean (375 / 768 / 1440 px, public + customer + admin).
- Test data created this pass (local DB only): accounts `qa-fix-*`, `verify-*`, `dup-phone-*` @hummingdrops.test; leads HD-REG-2026-31249; confirmed HD-REG-2026-74974 and HD-REG-2026-96087; CMS pages `qa-test-page-delete-me`, `verify-page-delete-me`, `verify-page2-delete-me` (plus earlier `qa-test-banner`, `browser-test-banner`).


## Repositioning (2026-12-03): fruit box → daily nutrition & wellness partner
Branch `feat/nutrition-wellness-repositioning` (not pushed). Owner decisions: build menu with placeholders; keep ₹3,500/₹4,000 with the same daily breakfast on both plans (Premium = juice drops + MedCity Labs discounts); free stock photos to swap later; keep 7:30 AM / closed Sundays.
- [x] Plan data: `boxInclusions` → `mealInclusions`, fruit/veg/salad/sprouts/dry-fruit lines removed everywhere (`src/types/plans.ts`, `lead-storage.ts`, tests)
- [x] Menu data file `src/types/menu.ts` (placeholders; calories render only when verified)
- [x] Homepage: new hero (photo, three pillars), Three Pillars, Breakfast Menu + How we cook, prominent MedCity Smiles, Who it's for, 3-step How it works, plans from shared data, FAQ rewritten and shown
- [x] Removed repetitive/outdated sections (why-humming-drops, feature-strip, two-pillars, box-anatomy) and unused fruit-box images/videos
- [x] About rewritten; MedCity Smiles page: mental-wellness focus areas + photos; plans, subscribe, login, register, contact, dashboard, footer, nav (+Menu, +About), metadata, WhatsApp text updated
- [x] Checks: typecheck, lint, 129 tests, production build; Chrome (desktop) visual pass of all homepage sections, /about, /medcity-smiles, /plans; headless sweep 375/768/1440 public routes: 0 axe violations, no horizontal overflow (fixed one contrast issue on the Recommended badge)
- [x] Legal pages: Refund & Pause Policy (/refund-policy) and Subscription Terms & Conditions (/terms) from client text
- [x] Full Chrome-extension check with local Docker Postgres (2026-12-03): all public links (18) OK; menu anchor, FAQ, brand switch; register → 5-step subscribe (Premium) → pending lead → admin lead details → admin confirm → active customer dashboard (all 5 pages). Fixed: review step showed "Pure Fruit" (shared DIETARY_TYPE_LABELS), admin lead details never showed the customer's dietary notes, sign-up agreement named "Terms of Service"
- [x] Headless sweep with test accounts: 81/81 route × viewport combos (public, customer, admin) — 0 axe violations, no overflow
- [ ] Waiting on client: menu items/ingredients/calories, own photos, MedCity Smiles session details (see BUGS.md OPEN #10)
