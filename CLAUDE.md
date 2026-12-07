<!-- BEGIN:nextjs-agent-rules -->
 
# Next.js: ALWAYS read docs before coding
 
Before any Next.js work, find and read the relevant doc in `<app>/node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth. The app runs Next.js 16.
 
<!-- END:nextjs-agent-rules -->

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Layout

One Next.js app in `portfolio-v3/` (own `package.json` and `node_modules`); the repo root holds only docs, CI and the git history. v2 was retired in Dec 2026 — its domain and old routes (`/about`, `/projects`, `/contact`) redirect into v3; the code lives on in git history.

| | `portfolio-v3/` |
|---|---|
| Next / React | 16.2 / 19.2 |
| Tailwind | v4, tokens in `app/globals.css` `@theme {}`, no config file |
| Routes | single page `/`, sections linked by `#anchor` (`#work`, `#about`) |
| Animation | Framer Motion only (no GSAP — `doc/decisions.md` ADR-002) |
| Icons | `lucide-react` |
| Contact | `mailto:` + WhatsApp links, no env vars |
| Domain | `https://ahammadabdullah.dev` (`hire.` subdomain 308-redirects to it) |
| Dev port | 3002 (`PORT=3002 npm run dev`) |

Commit scope convention: `feat(v3): ...`, `fix(v3): ...`.

## Commands

Run inside `portfolio-v3/`:

```bash
PORT=3002 npm run dev  # Dev server on :3002
npm run build          # Production build
npm run lint           # ESLint
```

No test suite configured. CI (`.github/workflows/portfolio-v3.yml`) runs typecheck, lint, build and `npm run check:bundle` (fails above 240 KB gzipped JS on the home page — raise the budget only on purpose).

## Conventions

**Framer Motion pattern:** Never import from `framer-motion` directly. Use `@/providers/MotionProvider`, which wraps the app in `LazyMotion` (`domAnimation`, `strict`) and re-exports `m` plus the animation hooks. Using `motion.*` instead of `m.*` throws under `strict`.

**Data files:** Static content lives in co-located `*Data.tsx` files. To edit content, change only these files.

## portfolio-v3 (current)

Positioning: aimed at CEOs/technical decision-makers burned by "AI slop" — pitches a developer who uses AI tools with judgment. Copy should stay business-facing, not dev-résumé-style.

- `app/page.tsx` renders `components/home/HomePage.tsx`, which stacks sections inside `FlowSection` wrappers from `components/ui/story-scroll.tsx` (CSS `position: sticky` + Framer Motion `useScroll` stacked-card scroll): Hero → Problem → Approach → Architecture → DebugLog → Credibility → CTA → AboutContact.
- Data: `components/work/ArchitectureData.tsx` (architecture write-ups for 4 current Rangs Group production systems — each with a `flow` diagram, decisions and a trade-off → `ArchitectureSection`; project names, links and screenshots are intentionally NOT shown), `components/about/AboutData.tsx` (`bio`, `experienceData` → AboutContact timeline, `skillsData` → Credibility stack rows, `aiToolsData`). No resume PDF anywhere — intentionally not published.
- Decisions: `portfolio-v3/doc/decisions.md` (ADRs for the CSP, GSAP removal, JS budget, live stats, no project names). Add an ADR when making a choice with a real cost. Security headers incl. CSP + HSTS live in `next.config.ts`.
- SEO: JSON-LD + metadata in `app/layout.tsx` (`BASE_URL`), v2 route redirects in `next.config.ts`, generated OG image `app/opengraph-image.tsx`, `robots.ts`, `sitemap.ts`, `manifest.ts`.
- Theme: near-black backgrounds (`--color-base` `#050506`), violet accent (`--color-accent` `#7C3AED`). Fonts: Inter, Plus Jakarta Sans, JetBrains Mono via `next/font`.
- `portfolio-v3/AGENTS.md` has more detail but its folder tree predates the single-page collapse (`about/`, `work/` pages no longer exist). Trust the code.
