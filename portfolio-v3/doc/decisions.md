# Decisions

Short records of the choices behind this site: what was decided, why, and what it costs.
Every push to `main` runs typecheck, lint, build and a JS budget
(`.github/workflows/portfolio-v3.yml`).

## ADR-001 — CSP without nonces

**Decision.** Send a Content-Security-Policy from `next.config.ts` with everything locked to this
origin, `object-src 'none'`, `frame-ancestors 'none'` and HSTS. Allow `'unsafe-inline'` scripts.

**Why.** Next.js inlines its hydration payload, so a strict script policy needs a per-request
nonce, and a nonce forces dynamic rendering. This page is static and loads no third-party code,
so the risk `'unsafe-inline'` guards against (injected script from untrusted input) has no entry
point here.

**Cost.** A security scanner grades it A, not A+. Revisit if the site ever renders user input or
adds a third-party script.

## ADR-002 — Replace GSAP with CSS sticky + Framer Motion

**Decision.** The stacked-section scroll effect uses `position: sticky` for pinning and Framer
Motion's `useScroll` for the rotation, instead of GSAP + ScrollTrigger.

**Why.** Framer Motion was already shipped for the rest of the site, so GSAP was a second
animation library for one effect. Home page JS went from 265 KB to 225 KB gzipped (same build,
same measurement: `npm run check:bundle`).

**Cost.** The sticky offset is computed from each section's height in JavaScript (a
`ResizeObserver`), since CSS can't express "stick when my bottom reaches the viewport bottom".

## ADR-003 — A JS budget in CI

**Decision.** `scripts/check-bundle.mjs` fails the build if the home page ships more than 240 KB of
gzipped JavaScript.

**Why.** The footer shows visitors the page's real JS size. A budget keeps that number from
creeping up unnoticed.

**Cost.** Adding a dependency may need the budget raised — on purpose, in a reviewed commit.

## ADR-004 — Live page stats are measured, never hardcoded

**Decision.** The footer reads JS size, third-party requests, cookies and load time from the
Performance API in the visitor's browser.

**Why.** A page that argues for verified work shouldn't show numbers nobody can check.

**Cost.** Numbers vary by visit and network, and dev builds are inflated (the footer says so).

## ADR-005 — Architecture notes, not a project showcase

**Decision.** The work section describes the architecture of production systems — context,
decisions, trade-offs, results — with no project names, links or screenshots.

**Why.** The systems are internal company tools, and the decisions are the part worth showing.

**Cost.** Visitors can't click through to a live product.
