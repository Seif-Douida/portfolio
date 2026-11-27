import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

const ignored = (p: string) => {
  try {
    execFileSync('git', ['check-ignore', '-q', p]);
    return true;
  } catch {
    return false;
  }
};

describe('privacy: files that must never be committed', () => {
  it.each([
    'sources/CVM.pdf',
    'Brand_guide.md',
    'cv/cv.md',
    'docs/design/home-desktop.html',
    'seif.jpeg',
    'Cinematic Warm-Lit Formal Portrait.webp',
    'CLAUDE.local.md',
    '.env.local',
    '.playwright-mcp/shot.png',
  ])('%s is ignored', (p) => expect(ignored(p)).toBe(true));

  it.each([
    'CLAUDE.md',
    'PROJECT_STATE.md',
    'content/projects.tsx',
    'docs/superpowers/specs/2026-11-26-portfolio-site-design.md',
    'src/app/page.tsx',
  ])('%s is tracked', (p) => expect(ignored(p)).toBe(false));
});
