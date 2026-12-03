# Project state

Last updated: 2026-12-03.

This file tracks progress on the portfolio site: what's done, what's next, what's waiting on Seif, and the last check results. Claude updates it after each piece of work. It is committed, so it holds no private details.

## Where we are

- **Phase:** building. The plan runs natively, task by task (Seif chose this on 26 Nov 2026).
- **Mockup:** the homepage is on its third pass, on the design canvas. A local copy is in `docs/design/`.
- **Design doc:** [docs/superpowers/specs/2026-11-26-portfolio-site-design.md](docs/superpowers/specs/2026-11-26-portfolio-site-design.md), approved by Seif.
- **Build plan:** [docs/superpowers/plans/2026-11-26-portfolio-foundation-and-homepage.md](docs/superpowers/plans/2026-11-26-portfolio-foundation-and-homepage.md). It covers build steps 1, 2, 4 and 7 in 14 tasks.
- **Plan progress:** all 14 tasks of the first plan are done, plus the case-study visuals, the sticky header, analytics, and the Elden Path case study. Everything up to the case-study visuals is pushed and live; the Task 14 fixes and the Elden Path work wait for Seif's commit.
- **How we run it now:** related tasks run as one bundle with one commit (Seif's call, 27 Nov 2026). Bundle 2 (Tasks 11 to 13) is done. Next: Task 14, the first deploy.
- **Live:** https://seifdouida.me on Vercel (Hobby), since 29 Nov 2026. `www.seifdouida.me` redirects to it. Every push to `main` deploys.
- **Next step:** the next plan, build step 3 (Education and achievements), starting with its mockup. The open items from bundle 2 come first if Seif wants.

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

- **Plan Tasks 11 to 13 (bundle 2),** done 2026-11-28:
  - **PatchPulse case study** at `/projects/patchpulse`: header strip (role, dates, status, links, stack) and the five parts, with 9 gold swords. Every number was re-checked against the repo at the pinned commit. The test count (1,718) links to the CI run. The PatchPulse card now links to it.
  - **Case study template:** MDX through `@next/mdx`, header-strip data checked by a zod schema, and any unknown `/projects/...` address is a real 404.
  - **Metadata:** a title and description on every page, a share image (ink, glow, name and line), `sitemap.xml`, `robots.txt`, a 404 page ("This page isn’t here."), and Vercel Analytics.
  - **Weekly link check:** `npm run links` checks every sword source, code link, live demo and the GitHub profile (15 of 15 ok today). A GitHub Actions workflow runs it every Monday and opens or comments on a `link-check` issue when a link breaks.
  - Every check (privacy, swords, links, palette, fonts, motion, placeholder text, accessibility, layout) now runs on the case study too.

- **Case-study visuals and sticky header,** done 2026-11-29, after Seif found the case study too plain:
  - **Key numbers** under the title: $0 a month, 91%, 0 of 30, 1,718, each with its sword.
  - **Interactive system diagram**, redrawn from the PatchPulse README: "All" plus six steps of one night's run (Fetch, Store, Explain, Publish, Answer, Watch), each lighting its parts with a caption. A wide layout on desktop, a tall one on phones. This is build step 6, brought forward.
  - **Three screenshots of the live dashboard** in browser frames that open the page: a Cyberpunk 2077 patch report, the monitoring page, and an Ask answer with the verifier's rewording. Captured 29 Nov 2026.
  - **Two charts** from the repo's reports: both causal methods against the pre-set rule, and the review tagger's speed against score. Each has hover and keyboard tooltips, a table of its numbers, and its sword.
  - **A sticky "On this page" list** of the five sections beside the text on wide screens.
  - **Sticky header** on every page: clear over the hero, translucent ink with a hairline once you scroll.

- **Analytics and domain,** done 2026-11-29:
  - Vercel Web Analytics counts page views. Seif's own visits are left out: open any page once with `?analytics=off` to stop counting that browser, `?analytics=on` to count it again.
  - No custom events: they need a paid Vercel plan (the account is on Hobby).
  - The site's address is pinned to `https://seifdouida.me` for the sitemap, robots.txt and share links; preview deployments use their own address.

- **Elden Path case study, and Waqtach live,** done 2026-12-03, after Seif put the Elden Path demo back online and opened the Waqtach pilot:
  - **Elden Path case study** at `/projects/elden-path`, written from Seif's draft and checked line by line against the Elden-Lore repo at commit f6adef5. Four key numbers ($0 a month, 67 of 67, 43 of 44, 449 tests) and 22 more swords in the text, all pinned to that commit.
  - **Its diagram:** "All" plus six steps of one question (Read, Ask, Understand, Find, Answer, Watch), wide and tall layouts. The diagram component is now generic: each project's parts, steps and layouts live in `content/case-studies/diagrams/`.
  - **Two charts:** every question answered, about ten times faster (before and after, three small panels on their own scales); and routing and retrieval on the questions each run routed, which were about the same.
  - **Three screenshots of the live site,** captured 3 Dec 2026: the "Melania" answer, the Moonveil answer with its source, and three phone screens. They show the product as it is, emblem and wiki pictures included (Seif's call).
  - **Left out of the draft:** the 0.4 s retired-model test, because no file or pull request in the repo shows it; "filtering did better on every one" became what the retriever's notes say. The draft's homepage-card suggestion is used as written.
  - **Elden Path card:** live again at `eldenpath.seifdouida.me`, status "Live, checked twice a day", new preview, stack with Gemini and Oracle Cloud, and a second proof line (67 evaluation questions, 2.2 s, $0 a month). The Projects intro says "all live" again.
  - **Waqtach card:** "Live pilot · Private repo", a preview of its landing page and a Site link. Still no code link.
  - Seif's draft moved to `sources/` so it stays out of the repo.

- **Plan Task 14, first deploy and review,** done 2026-11-29:
  - The full browser suite passes against the live site (94 passed, 1 skipped for the CV PDF).
  - Found and fixed: `?analytics=off` didn't work on the live site (the analytics script removes the query before the filter sees it); it now reads the page's own address.
  - Found and fixed: between 900 and 1199 px the hero text ran under the portrait. A test now keeps them 32 px apart.
  - Vercel's analytics script ignores automated browsers, so test runs never count as visits. Live-only checks confirm the script loads and the opt-out works.
  - Screenshots reviewed at 390, 768, 1024 and 1280 px.

## Build steps

- [x] 1. Foundation: `.gitignore`, `CLAUDE.md` split, repo setup commands, scaffold, tokens, fonts, layout, glow, nav, footer, CI and checks
- [x] 2. Homepage: sections from the mockup, motion set, mobile layout, `Proof`, `ImageDialog`
- [ ] 3. Education and achievements: mockup update, then cards with their images
- [x] 4. Case study template and PatchPulse (the diagram comes with step 6)
- [ ] 5. Job Insight and Elden Path case studies, then Waqtach and Jardin de Parfums (Elden Path done 3 Dec 2026)
- [x] 6. Interactive system diagram (PatchPulse and Elden Path; the others get theirs with step 5)
- [x] 7. Metadata, share image, sitemap, analytics, 404, weekly link check
- [ ] 8. About page

## Waiting on Seif

- **After the next push:** open https://seifdouida.me/?analytics=off once in each browser you use, phone included, so your own visits aren't counted.
- **PatchPulse test count:** the sword links to the CI run of 25 Nov 2026. GitHub deletes run logs after 90 days and shows them only to signed-in visitors, so the proof weakens. Suggested fix: add the count to the PatchPulse README (for example under Results), then the sword can point at that pinned line.
- **PatchPulse case study:** one line was added from the repo that the draft didn't have: the LLM judge missed its own calibration bar ("What the numbers don’t say"). Keep it or cut it.
- **Assets:** the CV as a PDF, without the phone number.
- **Content:** side-quest content for the About page.
- **Decisions:**
  - none open.
- **Elden Path case study:** read it on the next deploy. One line from the draft is held back until it has a source: the live test where the router moved past a retired model in 0.4 s. If a file or test log in the repo records it, it can go back in under "Failure paths".

## Known issues

- **PatchPulse's README still says "nightly",** but the job has run every other night since 5 Nov 2026.

## Last check run

3 Dec 2026, after the Elden Path case study: `npm run check` passed: lint, typecheck, 61 unit tests, build, 124 browser tests (4 skipped: the CV PDF check, and 3 analytics checks that run only against the live site). The first run caught a sword-marked phrase too long for a 390 px screen (sword marks never wrap); the sword now sits on a shorter phrase. Screenshots reviewed at 390 and 1280 px: case study (diagram in both layouts, both charts, all three screenshots loaded once scrolled to) and the homepage cards. `npm run links`: 34 of 34 ok.

## Next commit

The Task 14 fixes were never committed, so they go out with the Elden Path work in one commit. Seif runs:

```bash
git add -A
git status --short
git commit -m "feat: Elden Path case study with diagram, charts and screenshots; Elden Path live again; Waqtach live pilot card; analytics opt-out reads the page address; hero text clears the portrait at 900 to 1199 px; live analytics checks"
git push
```

`git status --short` should list no `sources/`, `cv/`, `docs/design/`, `Brand_guide.md`, `CLAUDE.local.md`, photos or `.env` files.
