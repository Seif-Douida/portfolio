# Portfolio site: foundation, homepage and first case study. Implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a checked, deployable first version of Seif's portfolio:

- the homepage (every section except Education and achievements);
- the PatchPulse case study;
- the metadata;
- the automated brand and privacy checks.

**Architecture:**

- Next.js App Router, with every route statically prerendered.
- Copy lives in typed files under `content/`. Swords resolve through one sources list, and case studies are MDX.
- Brand tokens are the only colours, radii and fonts that Tailwind knows.
- Vitest covers pure logic. Playwright runs the brand and privacy checks against `next build && next start`.

**Tech stack:**

- **App:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.
- **Content:** `@next/mdx` and zod.
- **Tests:** Vitest, Playwright and `@axe-core/playwright`.
- **Hosting:** `@vercel/analytics`; npm as the package manager; Node 24.

**Spec:** [docs/superpowers/specs/2026-11-26-portfolio-site-design.md](../specs/2026-11-26-portfolio-site-design.md). Read it before starting. The visual source of truth is the local mockup [docs/design/home-desktop.html](../../design/home-desktop.html): port its values (sizes, spacing, timings), and don't reinvent them.

**Scope.** This plan covers build steps 1, 2, 4 and 7 of the spec. These steps get their own plans once their input exists:

- step 3, Education and achievements (waits on its mockup update);
- step 5, the other case studies (waits on drafts Seif approves);
- step 6, the interactive diagram (waits on its mockup);
- step 8, the About page (waits on Seif's content).

Until step 3, the homepage goes straight from Research to Contact.

## Global constraints

- **Palette.** Only these eight colours, defined once in `src/app/globals.css` and mirrored in `src/lib/tokens.ts`:

  | Token | Hex |
  | --- | --- |
  | `ink` | `#15100F` |
  | `card` | `#1E1716` |
  | `border` | `#3A2A2E` |
  | `crimson` | `#C8102E` |
  | `crimson-bright` | `#E0173F` |
  | `gold` | `#C9A24B` |
  | `ivory` | `#F5EEE2` |
  | `parchment` | `#D9CFC0` |

- **Colour rules.**
  - Crimson never carries body text.
  - Gold never sits on ivory. Inside the ivory band, text is ink or crimson.
  - Focus rings are 2 px gold, with a 3 px offset.
- **Type.** Fraunces at the static weight 500, only at 20 px and up. Inter 400 for everything else. System monospace (`ui-monospace, "SF Mono", Menlo, Consolas, monospace`) for labels and numbers. Both fonts come through `next/font/google` with `display: 'swap'`.
- **Radii.** 14 px on cards, 10 px on browser frames, photos and placeholders, 8 px on buttons and small controls.
- **Motion:**
  - Only the glow loops (14 s and 18 s, `alternate`, `ease-in-out`).
  - Entrances play once and animate only `opacity` and `translate`, never `transform`.
  - Under `prefers-reduced-motion: reduce`, nothing animates and nothing is hidden.
- **The glow never overlaps Seif's photo.**
- **Copy.** First person, short sentences. Never invent a number, link or demo URL. Placeholder text never renders.
- **Privacy.**
  - Never commit `sources/`, `Brand_guide.md`, `cv/`, `docs/design/`, `seif.jpeg`, `Cinematic Warm-Lit Formal Portrait.webp`, `CLAUDE.local.md` or `.env*`.
  - The phone number never appears on the site.
  - No links to private repos.
- **Allowed GitHub links:** `github.com/Seif-Douida` (the profile), and the repos `patch`, `job-insight`, `Elden-Lore` and `portfolio`.
- **Pinned commits for sources** (each repo's `main` on 2026-11-26):

  | Repo | Commit |
  | --- | --- |
  | `patch` | `36a39fe83b3f04c3ab4615c55be06cee14e09af1` |
  | `job-insight` | `3c4fbd3a5351631c6dae07ea1f38eef2789dd2b7` |
  | `Elden-Lore` | `88f7e840bf7e7eb160569d8e0b507755e939b0d9` |

- **Working agreement:**
  - Claude never runs `git add`, `git commit`, `git push`, or any branch or remote command. It may run `git status`, `git diff` and `git check-ignore`.
  - Every task ends by running `npm run check`, updating `PROJECT_STATE.md` and handing Seif the commit commands.

## Review focus

These are the inputs and conditions the spec implies but doesn't spell out, most likely to bite first. Each has a test in the task named.

1. **Widths between phone and desktop** (768 and 1024 px) have no horizontal scroll and no overlapping blocks. Task 3 widens check 9 to 390, 768, 1024 and 1280.
2. **A keyboard-only visitor:**
   - every link and button shows the gold focus ring;
   - the image dialog moves focus to its close button, closes on Esc, and returns focus to its trigger.

   Tested in Tasks 4 and 6.
3. **Touch screens** don't leave hover effects stuck after a tap. Card lift and preview scroll apply only under `@media (hover: hover)`. Tested in Task 8.
4. **The Copy button works where the Clipboard API doesn't** (no permission, or an insecure context): it selects the address and says how to copy it. Tested in Task 10.
5. **Browsers without scroll-driven animation, and pages with JavaScript off,** still show every section fully. Tested in Task 5.

---

### Task 1: Scaffold, tooling and repo setup

**Files:**

- Create:
  - `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `playwright.config.ts`;
  - `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, all minimal;
  - `.gitignore`, `CLAUDE.local.md`, `tests/unit/privacy.test.ts`.
- Modify: `CLAUDE.md` (the split, plus the real commands), `PROJECT_STATE.md`.

**Interfaces:**

- Produces:
  - npm scripts: `dev`, `build`, `start`, `lint` (`eslint .`), `typecheck` (`tsc --noEmit`), `test:unit` (`vitest run`), `test:e2e` (`playwright test`), and `check` (lint, then typecheck, test:unit, build and test:e2e, in that order, stopping at the first failure).
  - The path aliases `@/*` → `./src/*` and `@content/*` → `./content/*`.

- [ ] **Step 1: Generate the app in a temporary folder, then move it into the repo root.**
  - `create-next-app` refuses a folder that already has files in it, so generate in the scratchpad:

    ```bash
    npx create-next-app@latest portfolio-tmp --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
    ```

  - Move everything except `.git`, `README.md` and `node_modules` into the portfolio root, then run `npm install`.
  - Add the dev dependencies: `vitest`, `@playwright/test`, `@axe-core/playwright` and `tsx`. Run `npx playwright install chromium`.
- [ ] **Step 2: Write `.gitignore`** with these entries, plus the Next defaults:
  - `sources/`, `Brand_guide.md`, `cv/`, `docs/design/`;
  - `/seif.jpeg`, `/Cinematic Warm-Lit Formal Portrait.webp`, `CLAUDE.local.md`;
  - `.env*`, `.vercel`, `.playwright-mcp/`, `test-results/`, `playwright-report/`.
- [ ] **Step 3: Split `CLAUDE.md`.**
  - Move these into `CLAUDE.local.md`:
    - the photo notes;
    - the `sources/` paragraph;
    - the `sources/CVM.pdf` line;
    - the instruction to act as a brand designer and keep `Brand_guide.md` up to date.
  - Add the line `@CLAUDE.local.md` to `CLAUDE.md`, so the private notes still load.
  - Replace the "no code yet" note with the real commands from the Interfaces block.
- [ ] **Step 4: Hand over the git setup.**
  - Seif runs:

    ```bash
    git init -b main
    git remote add origin https://github.com/Seif-Douida/portfolio.git
    ```

  - Wait for him to confirm before the next step.
- [ ] **Step 5: Write the failing privacy test** in `tests/unit/privacy.test.ts`:

```ts
import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

const ignored = (p: string) => {
  try { execFileSync('git', ['check-ignore', '-q', p]); return true; } catch { return false; }
};

describe('privacy: files that must never be committed', () => {
  it.each([
    'sources/CVM.pdf', 'Brand_guide.md', 'cv/cv.md', 'docs/design/home-desktop.html',
    'seif.jpeg', 'Cinematic Warm-Lit Formal Portrait.webp', 'CLAUDE.local.md',
    '.env.local', '.playwright-mcp/shot.png',
  ])('%s is ignored', (p) => expect(ignored(p)).toBe(true));

  it.each([
    'CLAUDE.md', 'PROJECT_STATE.md', 'content/releases.md',
    'docs/superpowers/specs/2026-11-26-portfolio-site-design.md', 'src/app/page.tsx',
  ])('%s is tracked', (p) => expect(ignored(p)).toBe(false));
});
```

- [ ] **Step 6: Run `npx vitest run tests/unit/privacy.test.ts`.** Before `.gitignore` is complete it fails. Expected now: PASS, with 14 tests.
- [ ] **Step 7: Run `npm run lint && npm run typecheck && npm run build`.** Expected: all three succeed.
- [ ] **Step 8: Run `git status --short --ignored`, then hand over the first commit.**
  - Confirm that every private path shows as `!!` and none shows as `??`.
  - Update `PROJECT_STATE.md` (step 1 in progress, the next commit).
  - Seif runs:

    ```bash
    git add -A
    git commit -m "chore: scaffold Next.js app, ignore rules and project docs"
    git push -u origin main
    ```

---

### Task 2: Brand tokens, fonts and base layout (checks 4 and 5)

**Files:**

- Create: `src/lib/tokens.ts`, `src/app/fonts.ts`, `tests/unit/colours.ts`, `tests/unit/palette.test.ts`, `tests/e2e/fonts.spec.ts`.
- Modify: `src/app/globals.css`, `src/app/layout.tsx`.

**Interfaces:**

- Produces:
  - **Tailwind utilities** generated from the tokens:
    - colours `ink`, `card`, `border`, `crimson`, `crimson-bright`, `gold`, `ivory`, `parchment` (for example `bg-ink` or `text-parchment`);
    - radii `rounded-card`, `rounded-frame`, `rounded-control`;
    - fonts `font-serif`, `font-sans`, `font-mono`.
  - **`tokens`** in `src/lib/tokens.ts`: `export const tokens = { ink: '#15100F', … } as const`, plus `export type TokenName = keyof typeof tokens`.
  - **`findColourLiterals(source: string): string[]`** in `tests/unit/colours.ts`. It returns every hex, `rgb()`, `rgba()`, `hsl()`, `hsla()`, `oklch()`, `oklab()`, `lab()` and `lch()` literal.
  - **`layout.tsx`:**
    - `<html lang="en">` carries the font variables;
    - `<body>` is ink on the outside and ivory text;
    - the first focusable element is a "Skip to content" link to `#main`;
    - the page content sits in `<main id="main">`.

- [ ] **Step 1: Write the failing tests.**

```ts
// tests/unit/palette.test.ts
import { globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { tokens } from '@/lib/tokens';
import { findColourLiterals } from './colours';

describe('findColourLiterals', () => {
  it('finds hex and functional colours', () => {
    expect(findColourLiterals('a{color:#fff;b:rgb(0 0 0);c:oklch(0.5 0.1 20)}')).toEqual(['#fff', 'rgb(', 'oklch(']);
  });
  it('ignores token references and color-mix of tokens', () => {
    expect(findColourLiterals('color:var(--color-ink);x:color-mix(in srgb,var(--color-card) 90%,transparent)')).toEqual([]);
  });
});

describe('check 4: palette', () => {
  const css = readFileSync('src/app/globals.css', 'utf8');
  const block = css.split('/* tokens:start */')[1].split('/* tokens:end */')[0];

  it('the token block defines exactly the eight brand colours', () => {
    const hexes = block.match(/#[0-9A-Fa-f]{6}/g)!.map((h) => h.toUpperCase()).sort();
    expect(hexes).toEqual(Object.values(tokens).map((h) => h.toUpperCase()).sort());
  });

  it('no colour literal anywhere else in src/ or content/', () => {
    const files = globSync('{src,content}/**/*.{ts,tsx,css,mdx}').filter((f) => !f.endsWith('tokens.ts'));
    const offenders = files.flatMap((f) => {
      let text = readFileSync(f, 'utf8');
      if (f.endsWith('globals.css')) text = text.replace(block, '');
      return findColourLiterals(text).map((lit) => `${f}: ${lit}`);
    });
    expect(offenders).toEqual([]);
  });
});
```

`tests/e2e/fonts.spec.ts` (check 5) reads every `.next/static/**/*.css` file and collects each `@font-face` that has a `url(` source, as a `family/weight` pair. It then asserts that the set of pairs equals `{"Fraunces/500", "Inter/400"}`, after normalising next/font's quoted family names.

- [ ] **Step 2: Run `npx vitest run tests/unit/palette.test.ts`.** Expected: FAIL, because `colours.ts` and the token markers don't exist yet.
- [ ] **Step 3: Implement the tokens, fonts and layout.**
  - In `globals.css`, inside `@theme`, reset Tailwind's defaults with `--color-*: initial; --radius-*: initial; --font-*: initial;`, then define the tokens between the `/* tokens:start */` and `/* tokens:end */` markers.
  - In `fonts.ts`, export `fraunces` (`weight: '500'`, `variable: '--font-fraunces'`) and `inter` (`weight: '400'`, `variable: '--font-inter'`), both with `subsets: ['latin']` and `display: 'swap'`.
  - Add the base styles: `color-scheme: dark`, and the focus ring `:focus-visible { outline: 2px solid var(--color-gold); outline-offset: 3px }`.
- [ ] **Step 4: Run `npx vitest run && npm run build && npx playwright test tests/e2e/fonts.spec.ts`.** Expected: PASS.
- [ ] **Step 5: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: brand tokens, fonts and base layout with palette and font checks"
  git push
  ```

---

### Task 3: The check harness and CI (checks 1, 3, 7, 8 and 9)

**Files:**

- Create:
  - `tests/routes.ts`, `tests/lib/phone.ts`, `tests/unit/phone.test.ts`;
  - `tests/e2e/privacy.spec.ts`, `tests/e2e/content.spec.ts`, `tests/e2e/a11y.spec.ts`, `tests/e2e/layout.spec.ts`;
  - `.github/workflows/ci.yml`.
- Modify: `playwright.config.ts`.

**Interfaces:**

- Produces:
  - **`routes: string[]`** in `tests/routes.ts`, starting as `['/']`. Every later task that adds a page appends to it.
  - **`findPhoneNumbers(text: string): string[]`** in `tests/lib/phone.ts`. It finds an optional `+`, then 9 or more digits, with spaces, dots, dashes or brackets allowed between the digits.
  - **`widths = [390, 768, 1024, 1280]`** in `tests/routes.ts`.
  - **Playwright config:**
    - `baseURL` is `process.env.BASE_URL ?? 'http://127.0.0.1:3100'`;
    - `webServer` is `npm run start -- --port 3100`, used only when `BASE_URL` is unset;
    - only the Chromium project runs.

- [ ] **Step 1: Write the failing unit test.**

```ts
// tests/unit/phone.test.ts
import { expect, it } from 'vitest';
import { findPhoneNumbers } from '../lib/phone';

it.each(['+213 555 12 34 56', '+44 7700 900123', '07700 900123', '0555 12 34 56', '(0)770-090-0123'])(
  'flags %s', (s) => expect(findPhoneNumbers(`call ${s} today`)).toHaveLength(1));

it.each(['about 2 million reviews', '2026-11-16', '4,134 reviews a second', '1120 × 1400', '16 → 32 → 64 → 128', 'June 2024 to now'])(
  'ignores %s', (s) => expect(findPhoneNumbers(s)).toEqual([]));
```

- [ ] **Step 2: Run `npx vitest run tests/unit/phone.test.ts`.** Expected: FAIL, because the module doesn't exist yet.
- [ ] **Step 3: Implement `findPhoneNumbers`, then write the e2e checks.** Each check runs for every route in `routes`:
  - **`privacy.spec.ts`:**
    - **Check 1:** `findPhoneNumbers(await page.innerText('body'))` is empty.
    - **The CV PDF:** if `public/Seif-Eddine-Douida-CV.pdf` exists, extract its text (the builder picks the PDF text tool) and assert the same. Skip this test when the file doesn't exist.
    - **Check 3:** every `a[href*="github.com"]` matches `^https://github\.com/Seif-Douida(/(patch|job-insight|Elden-Lore|portfolio)(/.*)?)?$`.
  - **`content.spec.ts` (check 7):** the body text contains none of `TODO`, `TBD`, `placeholder`, `to add`, `Draft note` or `[sword:`. Matching is case-insensitive for the words, and exact for `[sword:`.
  - **`a11y.spec.ts` (check 8):**
    - `new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa'])` returns no violation with impact `serious` or `critical`;
    - it runs at 390 and 1280 px.
  - **`layout.spec.ts` (check 9):**
    - at each width in `widths`, `document.documentElement.scrollWidth <= innerWidth`;
    - a full-page screenshot is saved to `test-results/screens/<route>-<width>.png` for review.
- [ ] **Step 4: Run `npx vitest run && npm run build && npx playwright test`.** Expected: PASS on the near-empty page.
- [ ] **Step 5: Write `.github/workflows/ci.yml`.**
  - It triggers on `push` and `pull_request`.
  - The job runs on `ubuntu-latest` with Node 24: `npm ci`, `npx playwright install --with-deps chromium`, then `npm run check`.
  - It uploads `test-results/` as an artefact on every run.
- [ ] **Step 6: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "test: privacy, content, accessibility and layout checks, plus CI"
  git push
  ```

  Then ask Seif to confirm the first Actions run is green.

---

### Task 4: The sources list, `Proof` and `ImageDialog` (check 2)

**Files:**

- Create:
  - `content/sources.ts`, `src/components/Proof.tsx`, `src/components/SwordIcon.tsx`, `src/components/ImageDialog.tsx`;
  - `src/assets/proofs/msc-degree.jpg`;
  - `tests/unit/sources.test.ts`, `tests/e2e/proof.spec.ts`.

**Interfaces:**

- Produces:
  - **The `Source` type:**

    ```ts
    export type Source = { id: string; label: string } & (
      | { kind: 'repo'; href: string }
      | { kind: 'image'; image: StaticImageData; alt: string; caption: string }
    );
    ```

  - **`sources: Source[]`** and **`getSource(id: string): Source`**, which throws `Error(\`Unknown source id: ${id}\`)` for an id it doesn't know.
  - **`Proof({ id, variant = 'inline', children }: { id: string; variant?: 'inline' | 'underline'; children: React.ReactNode })`**, a server component.
    - It renders `<span class="whitespace-nowrap" data-proof={id}>`, holding the number and then `SwordIcon`.
    - For a repo source, the number is an `<a class="proof">` with `target="_blank"` and `rel="noopener"`.
    - For an image source, the number is an `ImageDialog` trigger.
    - The accessible name ends with " (source)".
  - **`SwordIcon({ variant }: { variant: 'flat' | 'underline' })`.** Its SVG paths are copied from the mockup.
  - **`ImageDialog({ image, alt, caption, children, className }: { image: StaticImageData; alt: string; caption: string; children: React.ReactNode; className?: string })`**, a `'use client'` component.
    - It renders a `<button type="button">` trigger and a native `<dialog>` holding the image, the caption and a "Close" button.
    - When it opens, focus moves to Close.
    - Esc, Close, or a click on the backdrop closes it, and focus returns to the trigger.

- [ ] **Step 1: Check the MSc certificate for personal data.**
  - Open `sources/pics/MSc_degree.jpeg` and look for an ID number, date of birth or signature.
  - Blur any you find with a small `System.Drawing` script, writing the result to `src/assets/proofs/msc-degree.jpg` (at most 1600 px on the long edge).
  - Record in `PROJECT_STATE.md` what was blurred.
- [ ] **Step 2: Write the failing tests.**

```ts
// tests/unit/sources.test.ts
import { expect, it } from 'vitest';
import { getSource, sources } from '@content/sources';

const pinned = /^https:\/\/github\.com\/Seif-Douida\/(patch|job-insight|Elden-Lore)\/(blob\/[0-9a-f]{40}\/\S+|pull\/\d+)$/;

it('ids are unique', () => expect(new Set(sources.map((s) => s.id)).size).toBe(sources.length));
it('every repo source is a pinned permalink or a pull request', () => {
  for (const s of sources) if (s.kind === 'repo') expect(s.href, s.id).toMatch(pinned);
});
it('unknown ids throw', () => expect(() => getSource('nope')).toThrow('Unknown source id: nope'));
```

`tests/e2e/proof.spec.ts` (check 2) loops over every route and every `[data-proof]`:

- the element contains either an `a[href]` that matches `pinned`, or a `button`;
- clicking the button gives `dialog[open] img` with `naturalWidth > 0`, and focus is on "Close";
- pressing Esc closes the dialog, with focus back on the button.

- [ ] **Step 3: Run `npx vitest run tests/unit/sources.test.ts`.** Expected: FAIL, because the module doesn't exist.
- [ ] **Step 4: Implement the modules and seed `sources` with the homepage's swords.**
  - For each repo path, check it exists at its pinned commit with `curl -sI https://raw.githubusercontent.com/Seif-Douida/<repo>/<sha>/<path>`, and check each `#anchor` against the file's headings.

  | id | kind | target (`P` is the pinned `patch` commit, `J` the pinned `job-insight` commit) |
  | --- | --- | --- |
  | `msc-degree` | image | `src/assets/proofs/msc-degree.jpg`, caption "MSc in AI and Data Science, with Distinction. University of Hull, 2026." |
  | `pp-cost` | repo | `https://github.com/Seif-Douida/patch/blob/P/README.md#how-it-fits-together` |
  | `pp-injections` | repo | `https://github.com/Seif-Douida/patch/blob/P/reports/evals/2026-11-16.md` |
  | `ji-eval` | repo | `https://github.com/Seif-Douida/job-insight/blob/J/docs/methodology.md` |
  | `ji-quota` | repo | `https://github.com/Seif-Douida/job-insight/blob/J/README.md#engineering-notes` |

- [ ] **Step 5: Add a temporary row of all five proofs to `src/app/page.tsx`.** Then run `npx vitest run && npm run build && npx playwright test tests/e2e/proof.spec.ts`. Expected: PASS. The row is replaced in Task 7.
- [ ] **Step 6: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: sources list, Proof sword marks and image dialog"
  git push
  ```

---

### Task 5: Glow, motion and the `Section` shell (check 6)

**Files:**

- Create: `src/components/Glow.tsx`, `src/components/Section.tsx`, `tests/e2e/motion.spec.ts`.
- Modify: `src/app/globals.css`, which gets the motion block.

**Interfaces:**

- Produces:
  - **`Glow({ style, variant = 'a', size = 780 }: { style: React.CSSProperties; variant?: 'a' | 'b'; size?: number })`.**
    - It renders an `aria-hidden` div with `data-glow` and the class `glow glow-a` or `glow glow-b`.
    - It sits at `position: absolute; z-index: -1`, and `style` positions it.
  - **`Section({ id, label, title, children, glow, className }: { id: string; label: string; title: string; children: React.ReactNode; glow?: React.ReactNode; className?: string })`.**
    - It renders `<section id class="relative isolate px-[72px] pt-[120px]">`, then the glow, the gold label and the Fraunces 44 px `h2`.
    - It stacks on mobile.
  - **CSS classes:**
    - `.glow-a` and `.glow-b` run `drift-a` and `drift-b`, with the values from the mockup;
    - `.rise-in` uses `--i` for an `i × 90ms` delay, and runs `rise 0.7s cubic-bezier(.2,.7,.2,1) both`;
    - `.photo-in` runs `fade 1.2s ease-out .25s both`;
    - `.reveal` sits inside `@supports (animation-timeline: view())`, with `animation-range: entry 0% entry 35%`;
    - `rise` animates `opacity` and `translate: 0 14px` only.
  - **The reduced-motion block** lists `.glow-a, .glow-b, .rise-in, .photo-in, .reveal` at equal specificity, with `animation: none`.

- [ ] **Step 1: Write the failing test.**

```ts
// tests/e2e/motion.spec.ts — check 6 + review focus 5
import { expect, test } from '@playwright/test';
import { globSync, readFileSync } from 'node:fs';
import { routes } from '../routes';

for (const route of routes) {
  test(`${route}: only the glow loops`, async ({ page }) => {
    await page.goto(route);
    const loops = await page.evaluate(() => document.getAnimations()
      .filter((a) => a.effect?.getTiming().iterations === Infinity)
      .map((a) => (a.effect as KeyframeEffect).target?.hasAttribute('data-glow')));
    expect(loops.length).toBeGreaterThan(0);
    expect(loops.every(Boolean)).toBe(true);
  });

  test(`${route}: reduced motion stops everything and hides nothing`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    expect(await page.evaluate(() => [...document.querySelectorAll('main *')]
      .filter((e) => getComputedStyle(e).opacity !== '1').length)).toBe(0);
  });
}

test('without JavaScript every section heading is visible', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto('/');
  await page.waitForTimeout(1500);
  for (const h of await page.locator('main h2').all()) await expect(h).toBeVisible();
});

test('reveal only animates where scroll-driven animation is supported', () => {
  const css = globSync('.next/static/**/*.css').map((f) => readFileSync(f, 'utf8')).join('');
  expect(css).toMatch(/@supports\s*\(animation-timeline:\s*view\(\)\)\s*{[^}]*\.reveal/);
});
```

- [ ] **Step 2: Run `npm run build && npx playwright test tests/e2e/motion.spec.ts`.** Expected: FAIL, because nothing loops yet.
- [ ] **Step 3: Implement `Glow`, `Section` and the motion CSS.** Put one `Section` with a `Glow` on the page, as a stand-in for the sections that follow.
- [ ] **Step 4: Run `npm run build && npx playwright test tests/e2e/motion.spec.ts`.** Expected: PASS.
- [ ] **Step 5: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: glow, motion set and section shell with motion checks"
  git push
  ```

---

### Task 6: Site header, nav and footer

**Files:**

- Create:
  - `src/lib/site.ts`, `src/lib/cv.ts`;
  - `src/components/SiteHeader.tsx`, `src/components/MobileNav.tsx`, `src/components/SiteFooter.tsx`;
  - `tests/e2e/nav.spec.ts`.
- Modify: `src/app/layout.tsx`.

**Interfaces:**

- Produces:
  - **`site`:** `{ name, email, linkedin, github, location, hasAboutPage }`.
    - `name` is "Seif Eddine Douida", `location` is "Manchester, UK", and `hasAboutPage` is `false`.
    - `email` is the address in `content/contact.md`. Copy it from there; don't retype it.
    - `linkedin` and `github` are Seif's profile URLs from the spec and `content/contact.md`.
  - **`CV_PATH = '/Seif-Eddine-Douida-CV.pdf'`** and **`hasCv(): boolean`**. It checks at build time that `public/` contains the CV file.
  - **`navItems(): { label: string; href: string }[]`.**
    - In order: Projects `/#projects`, Experience `/#experience`, Research `/#research`, About `/about` (only when `hasAboutPage`), and Contact `/#contact`.
    - The header adds a "Download CV" link to `CV_PATH` only when `hasCv()` is true.
  - **The header** overlays the top 88 px of the page, so the hero photo runs behind it, as in the mockup.
  - **Below 900 px,** `MobileNav` (`'use client'`) shows a "Menu" button with `aria-expanded` and `aria-controls`. It toggles the list, and Esc closes it.
  - **The footer** shows "© 2026 Seif Eddine Douida" and "Every gold sword opens its source."

- [ ] **Step 1: Write the failing test** in `tests/e2e/nav.spec.ts`:
  - At 1280 px, the nav link texts are exactly `['Projects', 'Experience', 'Research', 'Contact']`.
  - No link points to `/about`.
  - No `a[href$=".pdf"]` exists while the PDF is missing.
  - At 390 px, the links are hidden. Clicking "Menu" sets `aria-expanded="true"` and shows them; Esc hides them again.
  - **Keyboard check (review focus 2):** press Tab through the header. For each focused element, the computed `outline-color` is `rgb(201, 162, 75)`.
- [ ] **Step 2: Run `npm run build && npx playwright test tests/e2e/nav.spec.ts`.** Expected: FAIL.
- [ ] **Step 3: Implement the header, nav and footer, and add them to `layout.tsx`.**
- [ ] **Step 4: Run `npm run build && npx playwright test tests/e2e/nav.spec.ts`.** Expected: PASS.
- [ ] **Step 5: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: site header, mobile nav and footer"
  git push
  ```

---

### Task 7: Hero

**Files:**

- Create: `src/components/home/Hero.tsx`, `src/assets/hero.(webp|jpg)`, `tests/e2e/hero.spec.ts`.
- Modify: `src/app/page.tsx`, which drops the temporary proof row.

**Interfaces:**

- Consumes: `Glow`, `Proof` (id `msc-degree`), `site`.
- Produces:
  - **`Hero()`:** the `<header id="top">` block of the homepage.
  - **The photo container** carries `data-portrait`. The photo fades at its edges with the mask from the mockup's `.portrait` rule, and has `mix-blend-mode: lighten`.

- [ ] **Step 1: Ask Seif which hero photo ships:** the mockup's portrait, or `seif.jpeg`. Copy that photo to `src/assets/hero.*`. Don't continue without an answer.
- [ ] **Step 2: Write the failing test** in `tests/e2e/hero.spec.ts`:
  - **Copy:** `h1` has the text "AI that shows its work.", and "shows" is in a span coloured crimson.
  - **Buttons:** "See the projects" links to `#projects`, and "How I work" to `#how`.
  - **Availability:** "Open to full-time, remote, relocation, and freelance." is visible.
  - **Entrance:** exactly 6 elements in the hero have the class `rise-in`, and the photo container has `photo-in`.
  - **The glow stays off the photo:** at widths 390, 1024 and 1280, step the glow animation to each end. Run `document.getAnimations()`, find the glow's animation, and set its `currentTime` to `0` and then to its duration. At both ends, assert that the `[data-glow]` box doesn't intersect the `[data-portrait]` box.
- [ ] **Step 3: Run `npm run build && npx playwright test tests/e2e/hero.spec.ts`.** Expected: FAIL.
- [ ] **Step 4: Implement `Hero` from the mockup's hero.** On mobile, put the photo above the text, and keep the glow beside or below the text.
- [ ] **Step 5: Run the test again.** Expected: PASS. Also review `test-results/screens/-390.png` and `-1280.png` against the mockup.
- [ ] **Step 6: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: hero with entrance motion"
  git push
  ```

---

### Task 8: Projects section

**Files:**

- Create:
  - `content/projects.tsx`;
  - `src/components/home/Projects.tsx`, `src/components/ProjectCard.tsx`, `src/components/BrowserFrame.tsx`;
  - `src/assets/previews/{patchpulse,jobinsight,jardin,elden}.jpg`, copied from `docs/design/`;
  - `tests/unit/projects.test.ts`, `tests/e2e/projects.spec.ts`.
- Delete: `content/releases.md`, once its copy and sources are ported.

**Interfaces:**

- Consumes: `Proof` (ids `pp-cost`, `pp-injections`, `ji-eval`, `ji-quota`), `Section`, `Glow`.
- Produces:
  - **Types and data in `content/projects.tsx`:**

    ```ts
    export type DemoState = 'live' | 'offline';
    export type Project = {
      slug: 'patchpulse' | 'job-insight' | 'elden-path' | 'waqtach' | 'jardin-de-parfums';
      tier: 'main' | 'also';
      label: string; status: string; name: string; line: string; proof: React.ReactNode; stack: string;
      demo?: { label: 'Dashboard' | 'Demo' | 'Preview'; url: string; state: DemoState };
      code?: string;
      preview?: { image: StaticImageData; address: string; alt: string; scrolls: boolean };
    };
    export const projects: Project[];
    ```

  - **`cardStatus(p: Project): string`** returns `'Demo offline'` when `p.demo?.state === 'offline'`, and otherwise `p.status`.
  - **`frameHref(p: Project, caseStudyHref: string | null): string | null`** returns:
    - the demo URL when the demo is live;
    - otherwise `caseStudyHref`;
    - otherwise `null`, which renders the frame as a plain `div`.
  - **`allDemosLive(ps: Project[]): boolean`** looks only at the main tier.
  - **`caseStudyHref(slug: Project['slug']): string | null`** returns `null` for every slug until Task 11.
  - **`ProjectCard({ project, caseStudy }: { project: Project; caseStudy: string | null })`** draws the main-tier card. **`SmallProjectCard`** draws the "Also built" card.
  - **`BrowserFrame({ address, image, alt, href, scrolls, height }: { address: string; image: StaticImageData; alt: string; href: string | null; scrolls: boolean; height: 350 | 240 })`.**
  - **Hover lift and preview scroll** sit inside `@media (hover: hover)`.

- [ ] **Step 1: Write the failing unit test.**

```ts
// tests/unit/projects.test.ts
import { expect, it } from 'vitest';
import { allDemosLive, cardStatus, frameHref, projects } from '@content/projects';

const elden = projects.find((p) => p.slug === 'elden-path')!;
const pp = projects.find((p) => p.slug === 'patchpulse')!;
it('main tier is PatchPulse, Job Insight, Elden Path', () =>
  expect(projects.filter((p) => p.tier === 'main').map((p) => p.name)).toEqual(['PatchPulse', 'Job Insight', 'Elden Path']));
it('also tier is Waqtach, Jardin de Parfums', () =>
  expect(projects.filter((p) => p.tier === 'also').map((p) => p.name)).toEqual(['Waqtach', 'Jardin de Parfums']));
it('an offline demo reads Demo offline', () => expect(cardStatus(elden)).toBe('Demo offline'));
it('PatchPulse status comes from its schedule', () => expect(cardStatus(pp)).toBe('Runs every other night'));
it('offline frame falls back to the case study, then to nothing', () => {
  expect(frameHref(elden, '/projects/elden-path')).toBe('/projects/elden-path');
  expect(frameHref(elden, null)).toBeNull();
  expect(frameHref(pp, null)).toBe('https://polite-glacier-0778d900f.4.azurestaticapps.net');
});
it('not all demos are live while Elden Path is offline', () => expect(allDemosLive(projects)).toBe(false));
it('Waqtach has no preview and no sword until its screenshot exists', () =>
  expect(projects.find((p) => p.slug === 'waqtach')!.preview).toBeUndefined());
```

- [ ] **Step 2: Run `npx vitest run tests/unit/projects.test.ts`.** Expected: FAIL.
- [ ] **Step 3: Port `content/releases.md` into `content/projects.tsx`.**
  - Elden Path gets `demo.state: 'offline'`.
  - Waqtach's proof is plain text ("125 tests, including race tests I checked fail when their lock is removed."), with no `Proof`.
  - The previews' addresses come from the mockup's address bars. Elden Path has `scrolls: false`.
  - Then delete `content/releases.md`.
- [ ] **Step 4: Run `npx vitest run tests/unit/projects.test.ts`.** Expected: PASS.
- [ ] **Step 5: Write the failing e2e test** in `tests/e2e/projects.spec.ts`:
  - **Intro:** `#projects .lede` doesn't contain "all live".
  - **Elden Path card:**
    - the status reads "Demo offline";
    - no link text is "Demo";
    - the page has no `a[href^="https://elden-path.vercel.app"]`;
    - its frame isn't a link.
  - **PatchPulse frame:** the link points to the dashboard URL, and its image has `naturalWidth > 0`.
  - **Waqtach card:** contains no frame.
  - **No case-study links:** the page has no "Read the case study" link yet.
  - **Hover:** hovering the PatchPulse card for 3 s gives:
    - a card transform of `matrix(1, 0, 0, 1, 0, -4)`;
    - a computed border colour of `rgb(200, 16, 46)`;
    - a preview image translateY below -300.
  - **Touch (review focus 3):** in a context with `hasTouch: true, isMobile: true`, `matchMedia('(hover: hover)').matches` is false, and after tapping the PatchPulse card its transform is `none`.
- [ ] **Step 6: Run `npm run build && npx playwright test tests/e2e/projects.spec.ts`.** Expected: FAIL.
- [ ] **Step 7: Implement the components from the mockup's `.proj`, `.frame` and `.small` rules.** Below 900 px the cards stack, with the preview first.
- [ ] **Step 8: Run `npm run build && npx playwright test`.** Expected: every test passes, including checks 2, 3 and 9 on the new content.
- [ ] **Step 9: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: projects section with live previews and offline demo state"
  git push
  ```

---

### Task 9: Experience, How I work and Research

**Files:**

- Create:
  - `content/experience.ts`;
  - `src/components/home/Experience.tsx`, `src/components/home/HowIWork.tsx`, `src/components/home/Research.tsx`;
  - `src/assets/research-thesis.jpg`, copied from `docs/design/`;
  - `tests/e2e/sections.spec.ts`.
- Modify: `content/experience-and-education.md`, which keeps only the education part, needed for step 3.

**Interfaces:**

- Produces:
  - **`experience: { role: string; org: string; place: string; dates: string; bullets: string[] }[]`**, with one entry: AI Engineer at AIUNIVERS, Algiers, hybrid, "JUN 2024 — NOW", and three bullets copied word for word from the draft.
  - **`principles: string[]`**: the five "How I work" lines, word for word from the mockup.

- [ ] **Step 1: Write the failing test** in `tests/e2e/sections.spec.ts`:
  - **Experience:** `#experience li` has 3 items.
  - **How I work:**
    - `#how ol li` has 5 items, and the first reads "I design the whole system, not just the model.";
    - **the gold-on-ivory rule:** no element inside `#how` has a computed `color` of `rgb(201, 162, 75)`;
    - `#how .label` is `rgb(200, 16, 46)`.
  - **Research:**
    - `#research h3` reads "Finding the cosmic web’s thinnest threads";
    - `#research img` has alt text "Seif presenting the 3D Residual U-Net architecture from his MSc thesis" and `naturalWidth > 0`.
- [ ] **Step 2: Run `npm run build && npx playwright test tests/e2e/sections.spec.ts`.** Expected: FAIL.
- [ ] **Step 3: Implement the three sections from the mockup.** The ivory band covers the glow, and none of these sections gets its own glow, apart from Research, which gets one on the left.
- [ ] **Step 4: Run `npm run build && npx playwright test`.** Expected: PASS.
- [ ] **Step 5: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: experience, how I work and research sections"
  git push
  ```

---

### Task 10: Contact, `CopyEmail` and the section order

**Files:**

- Create: `src/components/home/Contact.tsx`, `src/components/CopyEmail.tsx`, `tests/e2e/contact.spec.ts`.
- Delete: `content/contact.md`, once ported, after its address is in `site.email`.

**Interfaces:**

- Consumes: `site`, `hasCv`, `CV_PATH`.
- Produces: **`CopyEmail({ email }: { email: string })`**, a `'use client'` component.
  - It renders a `mailto:` link showing the address, and a button labelled "Copy".
  - When copying works, the button reads "Copied" for 2 s.
  - When `navigator.clipboard` is missing or rejects, it selects the address text and the button reads "Press Ctrl+C to copy" (or "⌘C" on Mac).

- [ ] **Step 1: Write the failing test** in `tests/e2e/contact.spec.ts`:
  - **The section order:** the ids of `main > [id]`, in DOM order, are `['top', 'projects', 'experience', 'how', 'research', 'contact']`.
  - **Copying works:** with clipboard permissions granted, clicking "Copy" makes the clipboard text equal to `site.email`, and the button reads "Copied".
  - **Copying fails (review focus 4):** with `addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))`:
    - clicking gives `window.getSelection().toString()` equal to `site.email`;
    - the button text contains "to copy".
  - **Links:** the LinkedIn and GitHub links match `site`, and there's no CV button while the PDF is missing.
- [ ] **Step 2: Run `npm run build && npx playwright test tests/e2e/contact.spec.ts`.** Expected: FAIL.
- [ ] **Step 3: Implement `Contact` and `CopyEmail` from the mockup's contact card.**
- [ ] **Step 4: Run `npm run build && npx playwright test`.** Expected: PASS.
- [ ] **Step 5: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: contact section with copy-email fallback"
  git push
  ```

---

### Task 11: The case study template and PatchPulse

**Files:**

- Create:
  - `src/mdx-components.tsx`;
  - `content/case-studies/meta.ts`, `content/case-studies/index.ts`, `content/case-studies/patchpulse.mdx`;
  - `src/app/projects/[slug]/page.tsx`, `src/components/case-study/CaseStudyHeader.tsx`;
  - `tests/unit/case-studies.test.ts`, `tests/e2e/case-study.spec.ts`.
- Modify:
  - `next.config.ts`, adding `withMDX` and `pageExtensions: ['ts', 'tsx', 'md', 'mdx']`;
  - `content/projects.tsx`, so `caseStudyHref` uses `hasCaseStudy`;
  - `content/sources.ts`, with the new entries;
  - `tests/routes.ts`, adding `'/projects/patchpulse'`.
- Delete: `content/case-studies/patchpulse.md`, once ported.

**Interfaces:**

- Produces:
  - **`caseStudyMetaSchema`** (zod), with the inferred type **`CaseStudyMeta`**:

    ```ts
    { slug: string; title: string; description: string; role: string; dates: string; status: string;
      stack: string[]; links: { label: string; href: string }[] }
    ```

  - **`caseStudies`** maps each slug to its module, for example `{ patchpulse: () => import('./patchpulse.mdx') }`. It comes with **`hasCaseStudy(slug: string): boolean`**.
  - **The page:**
    - `generateStaticParams()` lists every key of `caseStudies`, and `dynamicParams` is `false`;
    - `generateMetadata` uses `meta.title` and `meta.description`.
  - **`mdx-components.tsx`** styles `h2`, `p`, `ul`, `li` and `a`, and exposes `Proof` to MDX.
  - **The case-study page** has a `Glow` behind its header strip, so the motion check, which expects a glow on every route, holds.

- [ ] **Step 1: Ask Seif to confirm two parts of the PatchPulse draft.**
  - The "What's next" text. The draft proposes that launches were refused 4 of 5 times, plus the French reviews.
  - Whether the test count should cite the CI log.

  Anything he doesn't confirm is left out of the case study as an MDX comment.
- [ ] **Step 2: Write the failing tests.**
  - **`tests/unit/case-studies.test.ts`:**
    - every module's `meta` parses with `caseStudyMetaSchema`;
    - `hasCaseStudy('patchpulse')` is true and `hasCaseStudy('elden-path')` is false.
  - **`tests/e2e/case-study.spec.ts`:**
    - **The page:** `/projects/patchpulse` has the `h1` "PatchPulse", and its header strip contains "Solo", "Runs every other night" and a "Dashboard" link.
    - **The draft is fully converted:** the page has at least 8 `[data-proof]` and no text matching `/Interactive diagram|Count from the CI log/`.
    - **Unknown slugs:** `/projects/nope` returns 404.
    - **The homepage:** the PatchPulse card's "Read the case study" link goes to `/projects/patchpulse`, and no other card has one.
- [ ] **Step 3: Run `npx vitest run tests/unit/case-studies.test.ts`.** Expected: FAIL.
- [ ] **Step 4: Port the draft to MDX.**
  - Each `[sword: …]` becomes `<Proof id>`. Add a `sources.ts` entry for each, pinned to the `patch` commit and checked with `curl -sI`:

    | id | target |
    | --- | --- |
    | `pp-coverage` | `reports/causal/benchmark.md` |
    | `pp-verifier` | `reports/evals/2026-11-16.md` |
    | `pp-judge` | `reports/evals/2026-11-16.md` |
    | `pp-root-cause` | `reports/evals/2026-11-16.md` |
    | `pp-gate` | `https://github.com/Seif-Douida/patch/pull/40` |
    | `pp-aspects` | `reports/aspects/phase-2-eval.md` |

    `pp-injections` and `pp-cost` already exist.
  - The diagram slot renders nothing.
  - Then delete the `.md` draft.
- [ ] **Step 5: Run `npx vitest run && npm run build && npx playwright test`.** Expected: PASS. Checks 2, 3, 7 and 8 now cover the case study too.
- [ ] **Step 6: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: case study template and PatchPulse case study"
  git push
  ```

---

### Task 12: Metadata, share image, sitemap, robots, 404 and analytics

**Files:**

- Create:
  - `src/app/opengraph-image.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/not-found.tsx`;
  - `tests/e2e/meta.spec.ts`.
- Modify: `src/app/layout.tsx`, adding the metadata, `metadataBase` and `<Analytics />` from `@vercel/analytics/next`.

**Interfaces:**

- Produces:
  - **`metadataBase`:** `new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? \`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}\` : 'http://127.0.0.1:3100')`.
  - **The sitemap** lists `/` and `/projects/<slug>` for every `caseStudies` key.
  - **The share image** is 1200 × 630: ink, one glow, the name in Fraunces 500, and "AI that shows its work." The tokens come from `src/lib/tokens.ts`.

- [ ] **Step 1: Write the failing test** in `tests/e2e/meta.spec.ts`:
  - **Titles:** every route in `routes` has a unique non-empty `<title>` and a `meta[name=description]`.
  - **Sitemap:** `/sitemap.xml` contains every route in `routes`, and nothing else.
  - **Robots:** `/robots.txt` contains `Sitemap:`.
  - **Share image:** `/opengraph-image` responds with `content-type: image/png`.
  - **404:** `/nope` returns 404 and shows a link back to `/`.
- [ ] **Step 2: Run `npm run build && npx playwright test tests/e2e/meta.spec.ts`.** Expected: FAIL.
- [ ] **Step 3: Implement the routes and metadata.** The 404 page reads "This page isn't here." with a "Back to the homepage" link. It has no easter egg, because that's still undecided.
- [ ] **Step 4: Run `npm run build && npx playwright test`.** Expected: PASS.
- [ ] **Step 5: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "feat: metadata, share image, sitemap, robots, 404 and analytics"
  git push
  ```

---

### Task 13: The weekly link check

**Files:**

- Create: `scripts/check-links.ts`, `tests/unit/check-links.test.ts`, `.github/workflows/links.yml`.

**Interfaces:**

- Produces:
  - **`collectExternalUrls(): string[]`** returns, deduplicated:
    - every repo `href` in `sources`;
    - every project's `code` URL;
    - the `demo.url` of every demo whose state is `live`;
    - `site.github`.

    It leaves out LinkedIn, which answers automated requests with status 999.
  - **`checkUrl(url: string): Promise<{ url: string; ok: boolean; status: number | null }>`** sends a GET with a 15 s timeout, retries twice, and counts any 2xx or 3xx as ok.

- [ ] **Step 1: Write the failing test.**

```ts
// tests/unit/check-links.test.ts
import { expect, it } from 'vitest';
import { collectExternalUrls } from '../../scripts/check-links';

const urls = collectExternalUrls();
it('includes the pinned eval report', () => expect(urls.some((u) => u.includes('/reports/evals/2026-11-16.md'))).toBe(true));
it('skips offline demos', () => expect(urls.some((u) => u.startsWith('https://elden-path.vercel.app'))).toBe(false));
it('has no duplicates', () => expect(new Set(urls).size).toBe(urls.length));
```

- [ ] **Step 2: Run `npx vitest run tests/unit/check-links.test.ts`.** Expected: FAIL.
- [ ] **Step 3: Implement the script.**
  - Run with `npx tsx scripts/check-links.ts`, it prints one line per URL and exits with status 1 if any fails.
  - Write `links.yml`:
    - it runs on `schedule: cron '0 6 * * 1'` and on `workflow_dispatch`, with `permissions: issues: write`;
    - when the check fails, it comments on the open issue labelled `link-check`, or creates one with `gh issue create`.
- [ ] **Step 4: Run `npx vitest run && npx tsx scripts/check-links.ts`.** Expected: the tests PASS, and every URL is reported as ok.
- [ ] **Step 5: Run `npm run check`, update `PROJECT_STATE.md`, and hand over:**

  ```bash
  git add -A
  git commit -m "chore: weekly link check"
  git push
  ```

---

### Task 14: First deploy and review

**Files:**

- Modify: `PROJECT_STATE.md`.

- [ ] **Step 1: Ask Seif to connect the repo to Vercel.**
  - Have him import `Seif-Douida/portfolio` at vercel.com/new, keep the defaults, and send back the production URL.
  - Tell him that every push to `main` now deploys to that public address. Nobody knows the address yet, but anyone who has it can open the site.
- [ ] **Step 2: Run `BASE_URL=<production URL> npx playwright test` against the live site.** Expected: PASS.
  - The fonts check and the reveal check read `.next/` locally, so run them from a local build first.
- [ ] **Step 3: Review the screenshots** at 390, 768, 1024 and 1280 px against the mockup. List any differences in `PROJECT_STATE.md`.
- [ ] **Step 4: Update `PROJECT_STATE.md`.**
  - Mark build steps 1, 2, 4 and 7 as done.
  - Update "Waiting on Seif".
  - The next plan is step 3, Education and achievements, starting with its mockup.
- [ ] **Step 5: Hand over:**

  ```bash
  git add PROJECT_STATE.md
  git commit -m "docs: project state after first deploy"
  git push
  ```
