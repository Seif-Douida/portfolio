import { projects } from '@content/projects';
import { sources } from '@content/sources';
import { site } from '@/lib/site';

export type LinkResult = { url: string; ok: boolean; status: number | null };

// Every external link the site shows that a broken target would embarrass: each sword's repo
// source, each project's code, each live demo, and the GitHub profile. LinkedIn is left out: it
// answers automated requests with status 999 whether or not the page exists.
export function collectExternalUrls(): string[] {
  const urls = [
    ...sources.flatMap((s) => (s.kind === 'repo' ? [s.href] : [])),
    ...projects.flatMap((p) => (p.code ? [p.code] : [])),
    ...projects.flatMap((p) => (p.demo?.state === 'live' ? [p.demo.url] : [])),
    site.github,
  ];
  return [...new Set(urls)];
}

// GET with a 15 s timeout, retried twice. Any 2xx or 3xx counts as up.
export async function checkUrl(url: string): Promise<LinkResult> {
  let status: number | null = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(15_000),
        headers: { 'user-agent': 'portfolio-link-check' },
      });
      status = res.status;
      if (res.status >= 200 && res.status < 400) return { url, ok: true, status };
    } catch {
      status = null;
    }
  }
  return { url, ok: false, status };
}
