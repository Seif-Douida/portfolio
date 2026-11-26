# Portfolio site: design

Date: 2026-11-26. Status: revised with Seif's changes, waiting for his go-ahead.

> **This is not a final plan.** It's the direction we start building from, and things will change as we build. Each change gets recorded here, or in the brand guide if it's a brand decision. Progress lives in `PROJECT_STATE.md`.

## Why this site exists

Seif Eddine Douida is an AI engineer in Manchester (MSc in AI and Data Science, Distinction) looking for AI engineer and data science roles, with a PhD as a secondary path. The site is his main proof of work. A recruiter should understand in about 30 seconds what he builds, and should be able to check any number on the page in one click.

The brand line is "AI that shows its work". The site has to behave that way too: every key number carries a small gold sword that opens its source, and nothing on the site is invented.

## Goals

- **The homepage tells the story in a fixed order:** Hero, Projects ("Releases"), Experience ("Changelog"), How I work (the ivory band), Research, Education and achievements, Contact.
- **Each project has a case study page.** It has a header strip and five parts: the problem, what I built (with an interactive system diagram), how I checked it, what the numbers don't say, and what's next.
- **Every sword-marked number opens its source.** That is either a pinned commit in a public repo, or an image already shown on the page (a certificate, or an output of private work), opened larger in place.
- **It's fast and accessible.** Nearly all of it is static HTML, it meets WCAG 2.2 AA, it works at phone width, and it respects reduced motion.
- **The page feels alive without being busy.** The glow drifts, content arrives once, and things respond when the visitor touches them.
- **Automated checks enforce the brand and privacy rules,** so a mistake fails the build instead of reaching the live site.

## Non-goals

- No blog, CMS, contact form, newsletter, light-mode toggle or translations. The site is English only and dark, apart from the ivory band.
- No custom domain at launch. It ships on its `vercel.app` address, and a domain is added later.

## Anti-goals: these would make it a failure even if it works

- A number, link or demo URL that isn't real, or a sword that leads nowhere.
- Seif's phone number anywhere on the site, including inside the CV PDF.
- Code or links from private repos (Waqtach, Jardin de Parfums). Private work shows outputs only.
- Logos, symbols or artwork from games or franchises (for example the Elden Ring emblem or armour renders), even inside a screenshot.
- A heavy, JavaScript-driven page, or a template look.
- Motion that loops anywhere except the glow, blinks, or hides content until a script runs.

## Constraints

**Brand and voice.** The brand rules live in `Brand_guide.md`, which stays local and is never committed, and in the repo's `CLAUDE.md`.

- **Palette.** Eight colours only:

  | Token | Hex |
  | --- | --- |
  | ink | `#15100F` |
  | card | `#1E1716` |
  | border | `#3A2A2E` |
  | crimson | `#C8102E` |
  | bright crimson | `#E0173F` |
  | gold | `#C9A24B` |
  | ivory | `#F5EEE2` |
  | parchment | `#D9CFC0` |

  Crimson never carries body text. Gold is for small details only, and never sits on ivory. Focus rings are gold.
- **Type.** Fraunces 500 only at 20 px and up, Inter 400 for everything else, and system monospace for labels and numbers.
- **Corners** are rounded: 14 px on cards, 10 px on browser frames and photos, 8 px on buttons and small controls.
- **Motion.** See "Motion" under The design.
- **Voice.** First person, short sentences, and every claim backed by a number or an outcome.

**Content sources.**

- A project's facts come from its repo, which overrides the CV and the drafts.
- Draft copy is in `content/`: card copy (`releases.md`), the PatchPulse case study, experience and education, and contact. The hero lines and the five "How I work" rules are in the brand guide's copy bank.
- A number with no source yet stays out of the public site.

**Privacy.**

- The GitHub repo `Seif-Douida/portfolio` is public. Never commit these:
  - `sources/`, which holds the original CV with the phone number, and private project docs;
  - `Brand_guide.md`;
  - `cv/`;
  - the original photos in the root folder;
  - `docs/design/`.
- Private instructions for Claude move from `CLAUDE.md` to `CLAUDE.local.md`, which is also never committed.
- Before a certificate goes online, check it for ID numbers, dates of birth or signatures, and blur any you find.

## Approaches considered

**Framework.**

- **Next.js on Vercel (Seif's choice).** It's what Seif uses every day (Job Insight's and Elden Path's frontends, Jardin de Parfums, Waqtach), so he can maintain the site himself. The interactive diagram is React either way. The cost is more framework than a content site needs. Server Components and fully static pages keep the shipped JavaScript to a few small interactive pieces.
- **Astro (my earlier pick).** It ships even less JavaScript and suits content-first sites, but it's a framework Seif doesn't use. Seif chose Next.js.

**Content (my call).**

- **Chosen: MDX through `@next/mdx` for case studies, plus typed TypeScript data for cards, sources and experience.** It's the official Next.js route and adds the fewest dependencies. MDX lets the copy use real components, such as `<Proof id="…">` for swords.
- **A content layer (content-collections or Velite)** gives typed frontmatter, but adds a build dependency for five pages.
- **A headless CMS** is overkill. Seif edits in Git anyway.

**Styling (my call).**

- **Chosen: Tailwind CSS v4, with its default colours, fonts and radii removed and replaced by the brand tokens.** Seif already uses Tailwind, and with the defaults removed, a colour outside the eight tokens can't even be written as a utility class.
- **CSS Modules** would port the mockup's hand-written CSS more literally, but they don't enforce the palette.

## The design

**Stack.**

- Next.js 16 (App Router, the latest stable at scaffold time), TypeScript and Tailwind v4.
- Every route is prerendered statically on Vercel.
- `next/font/google` self-hosts the fonts with `display: swap`, so visitors never request Google.
- Fraunces is loaded as the static weight 500, without the optical-size axis the mockup uses. `next/font` only serves that axis with the full variable font, which would break the "500 only" rule.
- npm as the package manager.

**Routes.**

| Route | What it is |
| --- | --- |
| `/` | The homepage, built from the mockup |
| `/projects/[slug]` | Case studies: `patchpulse`, `job-insight`, `elden-path`, `waqtach`, `jardin-de-parfums` |
| `/about` | Side quests (interests), once Seif supplies the content |
| `/Seif-Eddine-Douida-CV.pdf` | The phone-free CV, supplied by Seif. Until it exists, the CV links are hidden |
| 404 | A plain on-brand page. Whether the "mask" easter egg lives here is undecided |

There is no separate evidence page: a hosted proof lives in the card it belongs to. The nav links to Projects, Experience, Research, About and Contact, followed by Download CV. A card links to its case study only once that page exists, and the About link is hidden until the About page has content.

**Content layout.** Drafts are converted in place, so there is only ever one copy of each piece of copy:

- `content/projects.ts` holds the card data: label, name, line, proofs, stack, links, preview image, whether a case study exists, and the demo's state (`live` or `offline`).
- `content/case-studies/*.mdx` holds the case studies, each exporting its header-strip data as `meta`. A zod schema checks `meta` at build.
- `content/sources.ts` is the sword registry. Each entry has an id, a short label, and either a GitHub permalink pinned to a commit SHA, or an image that is shown on the page.
- `content/achievements.ts` holds the education and achievement cards, each with its image.

**When a demo is offline** (Elden Path today, since its API returns 503):

- the card's status reads "Demo offline", and the Demo link is hidden;
- the preview frame links to the case study instead of the demo;
- the Projects intro doesn't claim everything is live.

When Seif says the demo is back, flipping one field restores all of this.

**Components** (names are suggestions):

- `Proof` renders the gold sword:
  - `<Proof id="pp-injections">0 of 30</Proof>` renders the number as a link to its source, followed by the flat sword, kept on one line.
  - `variant="underline"` draws the sword as the underline under a large number.
  - If the source is an image, clicking opens it in `ImageDialog` instead of following a link.
  - The link's accessible name ends with "(source)".
  - An unknown id fails the build.
- `ImageDialog` is a native `<dialog>` that shows an image larger, with its caption. It opens when the visitor clicks a sword or a card image. It closes with Esc, the close button, or a click outside.
- `AchievementCard` is used in Education and achievements: one card per item (MSc, DAIM hackathon, BSc, DevImpact mentor), each holding its own image. The image is a certificate or an event photo, and clicking it opens `ImageDialog`. The mockup for this section is updated, and Seif approves it, before it is built. That update also settles whether the "In the room" strip stays or its photos move into the cards.
- `BrowserFrame` shows the live product: three dots, the real address, and the preview image. It links to the live site.
- `ProjectCard` lays out text on the left and the `BrowserFrame` on the right. Below about 900 px it stacks, with the preview first. "Also built" uses a smaller version with the frame on top.
- `Glow` is a soft pool of crimson light, placed per section rather than as one fixed layer, so each section controls where it sits:
  - bright crimson at 35% in the centre, fading to nothing;
  - in the hero it sits bottom-left and never touches the photo.
- `CopyEmail` shows the address as a `mailto:` link with a Copy button.
- `SystemDiagram` is the case-study diagram, a client component:
  - Nodes and edges are data, and one gold node marks the step where the system checks itself.
  - Clicking a node (a real button) shows what it does, its key number as a `Proof`, and a pinned link to the code.
  - "Follow one review" steps a single item through the system, but only when clicked.
  - On mobile, the flow runs vertically.
  - Its visual design is mocked up and approved before it is built. Until then, the case-study page leaves its slot empty, never showing a placeholder.

**Motion.** Seif asked for a bit more animation than the first draft. The set below is shown in the mockup on the design canvas (version 21).

- **Loops: only the glow.**
  - Each `Glow` drifts on a 14 s or 18 s cycle, animating only `transform` and `opacity`.
  - Cards are 90% opaque, so the glow shows faintly through them.
- **Entrances, played once:**
  - **On load:** the hero's label, headline, lines and buttons rise into place one after another, 90 ms apart, 0.7 s each, and the photo fades in.
  - **On scroll:** project cards and section blocks rise into place once as they come into view. This uses CSS scroll-driven animation (`animation-timeline: view()`), so a browser without support simply shows the content, and nothing waits for JavaScript.
  - **Only `opacity` and `translate` are animated, never `transform`.** A `transform` animation overrides the hover lift; the mockup hit exactly that bug.
- **Responses to the visitor:**
  - Hovering a card lifts it 4 px and lights its border crimson.
  - The screenshot inside a browser frame scrolls slowly down while hovered, to show more of the product.
  - A sword slides 4 px out on hover.
  - The diagram steps when clicked, and `ImageDialog` opens.
- **With `prefers-reduced-motion`,** nothing moves, nothing is hidden, and hover keeps only the colour change.

**Visual reference.**

- The homepage mockup and its images are in `docs/design/` (`home-desktop.html` opens in a browser), and also on Seif's design canvas. That folder stays local and is never committed, because it holds the unreleased portrait.
- The real site matches the mockup at 1280 px.
- The mobile layout is the builder's call, within the rules above. Seif reviews it on the preview deploy.

**Images.**

- Use `next/image` with static imports.
- **Project previews:**
  - Captures are 1120 × 1400 JPEGs: the top 1580 px of the page, in a 1280 px wide window. The frame shows the top 350 px, and hovering scrolls to the rest.
  - PatchPulse shows a game's chart page and Job Insight the AI Engineer, UK page; Jardin de Parfums shows its home page.
  - Elden Path uses Seif's screenshot of the chat hub, which is one screen tall, so it doesn't scroll. Its chat view shows the Elden Ring emblem, so it can't be used.
  - Waqtach shows a placeholder frame until Seif sends a screenshot. Don't ship the placeholder: until then, show the card without a frame.
- **Other photos:**
  - Event photos, certificates and the thesis photo are shown as shot, with no colour grade.
  - The hero photo is whichever version Seif approves: the mockup's portrait or `seif.jpeg`. The component takes either. The portrait in the mockup has its own crimson rim light; that comes from the photo, not from the glow.

**Metadata.**

- Each page has its own title and description.
- `opengraph-image.tsx` renders the LinkedIn share card: ink, the glow, the name, and "AI that shows its work."
- Plus `sitemap.ts` and `robots.ts`.
- Vercel Web Analytics, which sets no cookies (my call; easy to drop).

## Checks

Playwright runs against `next build && next start`, together with lint and typecheck. It runs locally after every new feature (see "How we build"), and in CI on every push and pull request:

1. **No phone numbers.** It scans the text of every page and of the CV PDF for phone-like patterns: an optional +, then 9 or more digits with spaces, dots, dashes or brackets between them. The real number is never written in the repo.
2. **Every sword works:**
   - Every `.proof` has a target.
   - Image targets exist on the page and open in the dialog.
   - GitHub targets are permalinks pinned to a commit (`/blob/<40-hex>/`).
3. **No links to private code.** The only GitHub links allowed are to `patch`, `job-insight`, `Elden-Lore` and `portfolio` under `Seif-Douida`. A demo marked offline isn't linked anywhere.
4. **Palette.** No colour literal (hex, `rgb()`, `hsl()`, `oklch()` or Tailwind arbitrary colours) in `src/` or `content/`, outside the token block in the global stylesheet.
5. **Fonts.** The built CSS declares only Fraunces 500 and Inter 400.
6. **Motion:**
   - Only glow animations loop; every other animation is finite.
   - With reduced motion emulated, `document.getAnimations()` is empty and every element is fully visible.
   - The mockup failed this once: a more specific glow rule slipped past the reduced-motion override, and this check would have caught it.
7. **No draft text in the build:** "TODO", "TBD", "placeholder", "to add", "Draft note" or "[sword:".
8. **Accessibility.** axe-core finds no serious or critical issues on any route, at 1280 and at 390 px.
9. **Layout.** No horizontal scroll at 390 px. A screenshot of every route at 1280 × 800 and 390 × 844 is saved for review.

A weekly scheduled workflow fetches every external sword link and every linked demo, and opens a GitHub issue when one fails.

## How we build (agreed with Seif)

- **Claude never commits, pushes, or changes branches or the remote.** When a piece of work is done and checked, Claude gives Seif the exact git commands, and Seif runs them. Claude may run read-only git commands (`status`, `diff`, `check-ignore`) to confirm nothing private would be committed.
- **Claude runs the checks after every new feature:** lint, typecheck, build, the Playwright checks above, and a look at screenshots at desktop and phone width. A feature isn't done until they pass, and failures are reported as they are.
- **`PROJECT_STATE.md` tracks progress:** what's done, what's in progress, what's next, what's waiting on Seif, the last check results, and the commands for the next commit. Claude updates it after each piece of work. It is committed, so it holds no private details.

## Repo and deploy

- Claude writes `.gitignore` first. It excludes everything listed under Privacy, plus `node_modules`, `.next`, `.vercel`, `.env*`, `.playwright-mcp` and the Playwright reports.
- Seif then runs the setup commands Claude gives him: `git init` on branch `main`, the remote `github.com/Seif-Douida/portfolio`, and the first commit and push.
- Split `CLAUDE.md` into a public part (commands, architecture, the rules above) and `CLAUDE.local.md` (pointers to the brand guide and `sources/`, the photo and CV notes).
- Seif connects the repo to Vercel once, in the dashboard. After that, every push to a branch gets a preview deploy and `main` deploys to production.

## Build order

1. **Foundation:**
   - `.gitignore` and the `CLAUDE.md` split, then the repo commands for Seif;
   - the scaffold, tokens, fonts and layout;
   - `Glow`, nav and footer;
   - the CI workflow and checks 1 to 9, which start passing on a near-empty site.
2. **Homepage:**
   - the hero, projects (with offline demo support), experience, How I work, research and contact, ported from the mockup with real data from `content/`;
   - the motion set;
   - the mobile layout;
   - `Proof` and `ImageDialog`.
3. **Education and achievements:** the mockup update and Seif's approval, then `AchievementCard`, with each certificate checked for personal data first.
4. **Case study template and PatchPulse,** from the approved draft, without the diagram.
5. **Job Insight and Elden Path case studies.** I draft them from their repos, Seif approves, then they're built. Then the short Waqtach and Jardin de Parfums ones, which show outputs only.
6. **The interactive diagram,** after its mockup is approved.
7. **Metadata,** the share image, sitemap, analytics, the 404 page and the weekly link check.
8. **About page,** when Seif's side-quest content exists.

## Before launch

These are needed before the site goes public, but none of them blocks the build:

- **Seif supplies the CV PDF without the phone number,** and check 1 passes on it.
- **The three AI case studies are approved.**
- **Every certificate shown has been checked** for personal data.
- **Seif has reviewed the preview deploy** on a laptop and on his phone.

Elden Path's demo doesn't need to work for launch. Its card shows "Demo offline" until it's fixed.

## Left to the builder

- File and folder names beyond those given above.
- Breakpoints and the mobile nav, within the rules above.
- How to extract the PDF text for check 1.
- The exact regexes and allowlists in checks 1 to 7, as long as each rule above holds.
- Whether the preview captures are scripted (a Playwright script for PatchPulse, Job Insight and Jardin de Parfums) or done by hand.

## Still open, and not blocking

These decisions are Seif's. Each only changes an asset, a line of copy, or one section's layout:

- Which hero photo ships.
- The header name: full name, or "Seif".
- Whether "In the room" stays, once the achievement cards hold their own images.
- Elden Path's measured number, and when its demo is back.
- The Waqtach screenshot.
- The side-quest content.
- The thesis results figure.
- The 404 easter egg.
- A custom domain.
