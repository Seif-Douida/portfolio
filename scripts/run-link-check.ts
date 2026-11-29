import { checkUrl, collectExternalUrls } from './check-links';

// The weekly link check (.github/workflows/links.yml). Prints one line per link and exits with
// status 1 if any is down. Run with: npm run links
async function main() {
  const results = await Promise.all(collectExternalUrls().map(checkUrl));
  for (const r of results) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.status ?? 'no answer'} ${r.url}`);
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length} of ${results.length} links ok.`);
  if (failed.length > 0) process.exit(1);
}

void main();
