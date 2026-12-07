<!-- BEGIN:nextjs-agent-rules -->
 
# Next.js: ALWAYS read docs before coding
 
Before any Next.js work, find and read the relevant doc in `<app>/node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth. v2 and v3 run different Next.js majors (15 vs 16), so read the docs of the app you are editing.
 
<!-- END:nextjs-agent-rules -->

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Layout

Two independent Next.js apps, each with its own `package.json` and `node_modules`. The repo root contains only docs and the git history.

| | `portfolio-v2/` | `portfolio-v3/` (current) |
|---|---|---|
| Next / React | 15.3 / 19.1 | 16.2 / 19.2 |
| Tailwind | v3, `tailwind.config.ts` | v4, tokens in `app/globals.css` `@theme {}`, no config file |
| Routes | `/`, `/about`, `/projects`, `/contact` | single page `/`, sections linked by `#anchor` |
| Animation | Framer Motion + `react-intersection-observer` | Framer Motion only (no GSAP — `doc/decisions.md` ADR-002) |
| Icons | `react-icons` | `lucide-react` |
| Contact | EmailJS form (env vars) | `mailto:` + WhatsApp links, no env vars |
| Dev port | 3001 | 3002 (`PORT=3002 npm run dev`) |

Commit scope convention: `feat(v3): ...`, `fix(v2): ...`.

## Commands

Run inside the app folder (`portfolio-v2/` or `portfolio-v3/`):

```bash
npm run dev    # v2 → :3001; v3 → use PORT=3002 npm run dev
npm run build  # Production build
npm run lint   # ESLint
```

No test suite configured in either app. v3 CI (`.github/workflows/portfolio-v3.yml`) runs typecheck, lint, build and `npm run check:bundle` (fails above 240 KB gzipped JS on the home page — raise the budget only on purpose).

## Shared conventions (both apps)

**Framer Motion pattern:** Never import from `framer-motion` directly. Use `@/providers/MotionProvider`, which wraps the app in `LazyMotion` (`domAnimation`, `strict`) and re-exports `m` plus the animation hooks. Using `motion.*` instead of `m.*` throws under `strict`.

**Data files:** Static content lives in co-located `*Data.tsx` files. To edit content, change only these files.

**VersionSwitcher:** v2 only — fixed bottom-right button linking to v3 (`process.env.v2Domain` / `process.env.v3Domain` in `next.config.mjs`). Removed from v3.

## portfolio-v3 (current)

Positioning: aimed at CEOs/technical decision-makers burned by "AI slop" — pitches a developer who uses AI tools with judgment. Copy should stay business-facing, not dev-résumé-style.

- `app/page.tsx` renders `components/home/HomePage.tsx`, which stacks sections inside `FlowSection` wrappers from `components/ui/story-scroll.tsx` (CSS `position: sticky` + Framer Motion `useScroll` stacked-card scroll): Hero → Problem → Approach → Architecture → DebugLog → Credibility → CTA → AboutContact.
- Data: `components/work/ArchitectureData.tsx` (architecture write-ups for 4 current Rangs Group production systems — each with a `flow` diagram, decisions and a trade-off → `ArchitectureSection`; project names, links and screenshots are intentionally NOT shown), `components/about/AboutData.tsx` (`bio`, `experienceData` → AboutContact timeline, `skillsData` → Credibility stack rows, `aiToolsData`). No resume PDF anywhere — intentionally not published.
- Decisions: `portfolio-v3/doc/decisions.md` (ADRs for the CSP, GSAP removal, JS budget, live stats, no project names). Add an ADR when making a choice with a real cost. Security headers incl. CSP + HSTS live in `next.config.ts`.
- SEO: JSON-LD + metadata in `app/layout.tsx`, generated OG image `app/opengraph-image.tsx`, `robots.ts`, `sitemap.ts`, `manifest.ts`.
- Theme: near-black backgrounds (`--color-base` `#050506`), violet accent (`--color-accent` `#7C3AED`). Fonts: Inter, Plus Jakarta Sans, JetBrains Mono via `next/font`.
- `portfolio-v3/AGENTS.md` has more detail but its folder tree predates the single-page collapse (`about/`, `work/` pages no longer exist). Trust the code.

## portfolio-v2 (previous)

- **Pages → Components split:** Each route only exports metadata and renders one page component from `components/<section>/`.
- **Animations:** `inView` booleans are lifted to page-level components (e.g. `HomePage`) and passed as props.
- **Data:** `components/projects/ProjectData.tsx`, `components/about/AboutData.tsx` (skills, experience).
- **Assets:** Project screenshots in `assets/` (static imports). No resume PDF — intentionally not published.
- **Contact form:** EmailJS (`@emailjs/browser`). Env vars: `EMAIL_JS_SERVICE_ID`, `EMAIL_JS_TEMPLATE_ID`, `EMAIL_JS_PUBLIC_KEY` (see `.env.example`), exposed via `next.config.mjs` as `emailJsServiceID`, `emailsTemplateID`, `emailjsPublicKey`.
- **Styling:** GitHub dark palette in `tailwind.config.ts` (`bg-primary` `#0d1117`, `text-accent` `#58a6ff`, `terminal-*` accents). JetBrains Mono for everything. `glass`/`glow` utilities in `globals.css`.
