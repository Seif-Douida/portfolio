# Project state

Last updated: 2026-11-26.

This file tracks progress on the portfolio site: what's done, what's next, what's waiting on Seif, and the last check results. Claude updates it after each piece of work. It is committed, so it holds no private details.

## Where we are

- **Phase:** building. The plan runs natively, task by task (Seif chose this on 26 Nov 2026).
- **Mockup:** the homepage is on its third pass, on the design canvas. A local copy is in `docs/design/`.
- **Design doc:** [docs/superpowers/specs/2026-11-26-portfolio-site-design.md](docs/superpowers/specs/2026-11-26-portfolio-site-design.md), approved by Seif.
- **Build plan:** [docs/superpowers/plans/2026-11-26-portfolio-foundation-and-homepage.md](docs/superpowers/plans/2026-11-26-portfolio-foundation-and-homepage.md). It covers build steps 1, 2, 4 and 7 in 14 tasks.
- **Plan progress:** Tasks 1 to 4 of 14 done. Tasks 1 to 3 are pushed; Task 4 waits for Seif's commit.
- **Next step:** Task 5, the crimson glow, the motion set and the section shell.

## Done

- **Brand direction:** palette, type, voice, and the gold sword proof marks. Draft copy is in `content/`.
- **Homepage mockup, first pass,** done 2026-11-25.
- **Second and third passes,** done 2026-11-26:
  - rounded corners;
  - live product previews in browser frames;
  - Side quests moved to an About page;
  - photos shown as shot, with no grading;
  - the crimson glow animated and kept off the hero photo;
  - the motion set: hero entrance, cards rising into view, hover lift, scrolling previews, sword slide;
  - pictures chosen for Elden Path and the thesis.
- **Stack chosen:** Next.js on Vercel. The design doc is written and revised.
- **Plan Task 1,** done 2026-11-26: Next.js 16.4 app with Tailwind 4.3, Vitest and Playwright set up; `.gitignore` keeps every private file out (checked by a test); `CLAUDE.md` split into a public file and a local `CLAUDE.local.md`.
- **Plan Task 2,** done 2026-11-26: the eight brand colours, three corner radii and the fonts (Fraunces 500, Inter 400) are the only ones Tailwind knows; skip link and base layout. Tests check the palette (no colour outside the eight anywhere in the code), that only those two fonts ship, and that every Fraunces element renders at 500.
- **Plan Task 3,** done 2026-11-26: the automated checks, run on every page at every push by a GitHub Actions workflow:
  - no phone number on the page or in the CV PDF;
  - GitHub links go only to the public repos;
  - no placeholder or draft text;
  - no serious accessibility problem at phone and desktop width;
  - no sideways scrolling at 390, 768, 1024 and 1280 px, with a screenshot of each for review.

  Each check was first shown to fail on a deliberately broken page. The first GitHub Actions run was green.
- **Plan Task 4,** done 2026-11-26: the gold sword proof marks.
  - `content/sources.ts` lists every source. Repo links are pinned to a commit; each was checked to exist and to contain its number.
  - A sword on a repo number opens the file in a new tab. A sword on an image (the MSc certificate) opens it larger in a dialog that works by keyboard.
  - Check 2 tests every sword on every page.
  - **MSc certificate:** checked for personal data. It shows no ID number, date of birth or signature (the folder covers the signature area), so nothing was blurred. It was re-saved without metadata.
  - The homepage has a temporary row showing all five swords; Task 7 replaces it.

## Build steps

- [ ] 1. Foundation: `.gitignore`, `CLAUDE.md` split, repo setup commands, scaffold, tokens, fonts, layout, glow, nav, footer, CI and checks
- [ ] 2. Homepage: sections from the mockup, motion set, mobile layout, `Proof`, `ImageDialog`
- [ ] 3. Education and achievements: mockup update, then cards with their images
- [ ] 4. Case study template and PatchPulse
- [ ] 5. Job Insight and Elden Path case studies, then Waqtach and Jardin de Parfums
- [ ] 6. Interactive system diagram
- [ ] 7. Metadata, share image, sitemap, analytics, 404, weekly link check
- [ ] 8. About page

## Waiting on Seif

- **Before Task 7:** which hero photo ships.
- **Before Task 11:** confirm PatchPulse's "What's next" text and its test count.
- **Once the repo is pushed,** connect it to Vercel in the dashboard (one time).
- **Assets:**
  - the CV as a PDF, without the phone number;
  - the Waqtach screenshot.
- **Content:** side-quest content for the About page.
- **Decisions:**
  - which hero photo ships;
  - the header name (full name or "Seif").
- **Elden Path:**
  - the demo fix (the card says "Demo offline" until then);
  - the measured number.

## Known issues

- **Elden Path's API returns 503,** seen on 26 Nov 2026, so the demo chat can't answer.
- **PatchPulse's README still says "nightly",** but the job has run every other night since 5 Nov 2026.

## Last check run

26 Nov 2026, after Task 4: `npm run check` passed: lint, typecheck, 34 unit tests, build, 14 browser tests (1 skipped: the CV PDF check waits for the PDF).

## Next commit

After Task 4. Seif runs:

```bash
git add -A
git status --short
git commit -m "feat: sources list, Proof sword marks and image dialog"
git push
```
