import { expect, test } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { extractText, getDocumentProxy } from 'unpdf';
import { findPhoneNumbers } from '../lib/phone';
import { routes } from '../routes';

const cvPdf = 'public/Seif-Eddine-Douida-CV.pdf';
const allowedGitHub = /^https:\/\/github\.com\/Seif-Douida(\/(patch|job-insight|Elden-Lore|portfolio)(\/.*)?)?$/;

for (const route of routes) {
  test(`check 1: no phone number on ${route}`, async ({ page }) => {
    await page.goto(route);
    expect(findPhoneNumbers(await page.innerText('body'))).toEqual([]);
  });

  test(`check 3: GitHub links on ${route} go only to public repos`, async ({ page }) => {
    await page.goto(route);
    const hrefs = await page.locator('a[href*="github.com"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
    expect(hrefs.filter((h) => !allowedGitHub.test(h))).toEqual([]);
  });
}

test('check 1: no phone number in the CV PDF', async () => {
  test.skip(!existsSync(cvPdf), 'the CV PDF is not supplied yet');
  const pdf = await getDocumentProxy(new Uint8Array(readFileSync(cvPdf)));
  const { text } = await extractText(pdf, { mergePages: true });
  expect(findPhoneNumbers(text)).toEqual([]);
});
