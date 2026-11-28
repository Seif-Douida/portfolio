# Project state

Last updated: 2026-11-28.

This file tracks progress on the portfolio site: what's done, what's next, what's waiting on Seif, and the last check results. Claude updates it after each piece of work. It is committed, so it holds no private details.

## Where we are

- **Phase:** building. The plan runs natively, task by task (Seif chose this on 26 Nov 2026).
- **Mockup:** the homepage is on its third pass, on the design canvas. A local copy is in `docs/design/`.
- **Design doc:** [docs/superpowers/specs/2026-11-26-portfolio-site-design.md](docs/superpowers/specs/2026-11-26-portfolio-site-design.md), approved by Seif.
- **Build plan:** [docs/superpowers/plans/2026-11-26-portfolio-foundation-and-homepage.md](docs/superpowers/plans/2026-11-26-portfolio-foundation-and-homepage.md). It covers build steps 1, 2, 4 and 7 in 14 tasks.
- **Plan progress:** Tasks 1 to 10 of 14 done. Tasks 1 to 10 are committed; the review changes of 28 Nov wait for Seif's commit.
- **How we run it now:** related tasks run as one bundle with one commit (Seif's call, 27 Nov 2026). Next bundle: Tasks 11 to 13 (PatchPulse case study, metadata and share image, 404, weekly link check). Then Task 14, the deploy.
- **Next step:** bundle 2, once Seif has pushed the homepage review changes.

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
- **Plan Tasks 5 to 10,** done 2026-11-27: the homepage, built from the mockup.
  - **Shell:** the animated crimson glow (the only looping motion), the section frame, a header that sits over the hero photo, a Menu button below 900 px, and the footer.
  - **Hero:** Seif's original photo (his choice), the entrance animation, and the MSc sword. The glow is tested to stay clear of the photo at phone, laptop and desktop widths.
  - **Projects:** PatchPulse, Job Insight and Elden Path with live previews in browser frames that scroll on hover. Elden Path reads "Demo offline" with no demo link. Waqtach and Jardin de Parfums sit under "Also built".
  - **Experience, How I work (the ivory band), Research and Contact,** with a Copy button for the email that still works where the clipboard is blocked.
  - **Motion:** cards rise into view as you scroll; under reduced motion nothing moves and nothing is hidden; hover effects apply only to mouse users.
  - **New checks:** motion, nav and keyboard focus, hero, projects, sections, contact; and the layout check now also catches content running past the screen edge (it caught a real overflow on phones).
  - The drafts `content/releases.md` and `content/contact.md` are now in code and were removed; `content/experience-and-education.md` keeps only the education half, for its later bundle.

- **Homepage review changes,** done 2026-11-28, from Seif's first look at the site:
  - **Hero:** the photo is cut out from its background and stands on a plain card like the project cards, cropped from the shoulders up, the head rising above it. A gold hairline frame sits offset behind the card. On load the photo rises into the card and the frame slides out; on desktop the card tilts toward the mouse. The 608 px photo was upscaled so it stays sharp on high-density screens; a test checks the file is wide enough.
  - **Header links** glide to their section instead of jumping (they still jump under reduced motion).
  - **Cards and sections** now rise in once as they arrive, staggered, in every browser. Before, the effect was tied to scroll position and finished too quickly to see.
  - **How I work** is now a rounded ivory panel with large crimson numerals, and its heading stays in view on desktop. This one is a proposal: Seif said the band looked off, so he confirms the new version.
  - **"Email copied" banner,** in the style of a Souls-like death screen, when the email is copied.
  - **Fixed along the way:** the space above the phone portrait pushed the site header down; a test now holds the header at the top.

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

- **Before bundle 2:** nothing. Both PatchPulse answers are in (28 Nov 2026): "What's next" is improving the results and adding more data sources for a broader read of sentiment; the test count is 1,718 passing in the latest CI run (1,318 checks, 284 integration, 116 web; run of 25 Nov 2026).
- **Once the repo is pushed,** connect it to Vercel in the dashboard (one time).
- **Assets:**
  - the CV as a PDF, without the phone number;
  - the Waqtach screenshot.
- **Content:** side-quest content for the About page.
- **Decisions:**
  - confirm the new How I work panel (or say what still feels off).
- **Elden Path:**
  - the demo fix (the card says "Demo offline" until then);
  - the measured number.

## Known issues

- **Elden Path's API returns 503,** seen on 26 Nov 2026, so the demo chat can't answer.
- **PatchPulse's README still says "nightly",** but the job has run every other night since 5 Nov 2026.

## Last check run

28 Nov 2026, after the homepage review changes: `npm run check` passed: lint, typecheck, 42 unit tests, build, 57 browser tests (1 skipped: the CV PDF check waits for the PDF). Screenshots reviewed at 390 and 1280 px (the hero at 2x density), including the banner and the reveal.

## Next commit

After the 28 Nov homepage review changes. Seif runs:

```bash
git add -A
git status --short
git commit -m "feat: homepage review: cut-out hero portrait in a framed card, smooth section links, staggered reveals, How I work panel, Email copied banner"
git push
```
