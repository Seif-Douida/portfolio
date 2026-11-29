# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md
@CLAUDE.local.md

## What this project is

Seif Eddine Douida's portfolio website, part of his personal visual identity (the same identity is reused on his LinkedIn and GitHub banners). The primary audience is AI engineer and data science recruiters, with the PhD path secondary.

The build follows [docs/superpowers/specs/2026-11-26-portfolio-site-design.md](docs/superpowers/specs/2026-11-26-portfolio-site-design.md), a starting direction rather than a final plan, and the current implementation plan in `docs/superpowers/plans/`. Progress is tracked in `PROJECT_STATE.md`.

The GitHub repo (`Seif-Douida/portfolio`) is **public**. Private inputs (the brand guide, `sources/`, the CV, the design mockup, original photos) stay local and are listed in `.gitignore`; never commit them.

## Commands

- `npm run dev`: local dev server.
- `npm run build` / `npm run start`: production build and server.
- `npm run lint`, `npm run typecheck`.
- `npm run test:unit`: Vitest (`tests/unit/`). One file: `npx vitest run tests/unit/<name>.test.ts`.
- `npm run test:e2e`: Playwright (`tests/e2e/`) against `next start` on port 3100. Needs a fresh `npm run build`. One file: `npx playwright test tests/e2e/<name>.spec.ts`. Against a deployed site: `BASE_URL=<url> npx playwright test`.
- `npm run check`: lint, typecheck, unit tests, build and e2e tests, in that order. Run it after every feature.
- `npm run links`: checks every external link the site shows (sword sources, code, live demos, GitHub). Also runs weekly in GitHub Actions (`.github/workflows/links.yml`).
- On Windows, run tests from PowerShell. From Git Bash every Vitest file fails with "Cannot read properties of undefined (reading 'config')": the shell reports the drive as `C:` instead of `c:`, so Vitest loads twice.
- If a CSS change is missing from `npm run build` output, delete `.next/` and rebuild: Turbopack's build cache once kept a stale `globals.css`.
- Check 9 saves full-page screenshots to `test-results/screens/<route>-<width>.png` for review, taken under reduced motion so scroll-revealed blocks show.

## Architecture

- Next.js 16 App Router (`src/app/`), every route statically prerendered; Tailwind CSS v4 with its defaults replaced by the brand tokens.
- Site copy lives in typed files under `content/`; case studies are MDX. Every sword mark resolves through one sources list.
- This Next.js version differs from older ones: read the guide in `node_modules/next/dist/docs/` before using a framework API.

## How we work

- **Never commit, push, or change branches or the remote.** When a piece of work is done and checked, give Seif the exact git commands to run, and he handles the repo. Read-only git commands (`status`, `diff`, `check-ignore`) are fine, for example to confirm nothing private would be committed.
- **Run the checks after every new feature:** `npm run check`, plus a look at screenshots at desktop and phone width. A feature isn't done until they pass. Report failures as they are.
- **Update `PROJECT_STATE.md` after each piece of work:** what's done, in progress, next, waiting on Seif, the last check results, and the next commit's commands. It is committed, so keep private details out of it.

## Sources of truth

- **Project details** (what a project does, its architecture, metrics, tests, deploys) come from the project's repository. The repo overrides the CV and any draft copy.
- **Everything else** (availability, work status, interests) comes from Seif directly or from the brand guide.
- Never invent metrics, links or demo URLs. A number with no source yet stays off the site and is listed under "Waiting on Seif" in `PROJECT_STATE.md`. Placeholder text never renders.
- The phone number in the CV must never appear on the public site.

## Brand rules that are easiest to break

- **Palette is locked.** Only the eight tokens (ink `#15100F`, card `#1E1716`, border `#3A2A2E`, crimson `#C8102E`, bright crimson `#E0173F`, gold `#C9A24B`, ivory `#F5EEE2`, parchment `#D9CFC0`), defined once in `src/app/globals.css` and mirrored in `src/lib/tokens.ts`. Don't add colours without Seif deciding it first.
- **Crimson is only about 3.2:1 on ink and about 3.0:1 on card.** Never use it for body text. Use it for large headings (24 px and up), borders, buttons and glows. Button labels are ivory on crimson (about 5.1:1). Focus rings are gold.
- **Gold is for small details only** (labels, hairlines, fine line art). Never gold text on ivory (about 2:1). Inside the ivory band, text is ink or crimson.
- **Fraunces 500 only at 20 px and up**; Inter 400 for everything else; system monospace for labels and numbers.
- **Motion:** only the crimson glow loops, and it never sits on Seif's photo. Entrances play once: the hero on load, and cards and sections as they scroll into view. Animate entrances with `opacity` and `translate`, never `transform`, which would override the hover lift. Everything else responds to the visitor: hover lift, scrolling previews, sword slide, clicks. Under `prefers-reduced-motion`, nothing moves and nothing is hidden. Corners are rounded (14 px cards, 10 px frames and photos, 8 px buttons). No pure black, no neon, no flicker, no generic red-on-black hacker look.
- **Personal interests (masks, video games, swords, fantasy) add flavour, never the theme.** Franchises can be named in text, but never use their logos, symbols or artwork (for example the Elden Ring emblem).
- **Homepage section order is fixed** (Hero, Releases, Changelog, How I work in the ivory band, Research, Education and achievements, Contact). Side quests live on a separate About page. Project cards show a preview of the live product in a browser frame; architecture diagrams belong in the case studies.
- **Voice:** first person, short sentences, every claim backed by a number or an outcome. Product vocabulary ("releases", "changelog", "side quests") appears only two or three times across the whole site.
- **Private work** (Waqtach, Jardin de Parfums) shows outputs only: no code, no links to private repos.
