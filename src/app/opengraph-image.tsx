import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { tokens } from '@/lib/tokens';

// The share image for every page: ink, one crimson glow, the name in Fraunces 500 and the line.
// Generated once at build. Colours come from tokens.ts (CSS variables don't reach here).
export const alt = 'Seif Eddine Douida, AI engineer: AI that shows its work.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Read at module level, as the Next.js docs do, so the image is generated once at build.
const fraunces = await readFile(
  join(process.cwd(), 'node_modules/@fontsource/fraunces/files/fraunces-latin-500-normal.woff'),
);

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 96px',
          background: tokens.ink,
          position: 'relative',
          fontFamily: 'Fraunces',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -260,
            bottom: -420,
            width: 900,
            height: 900,
            borderRadius: 450,
            background: `radial-gradient(circle, ${tokens['crimson-bright']} 0%, ${tokens.crimson} 30%, transparent 70%)`,
            opacity: 0.35,
          }}
        />
        <div style={{ display: 'flex', width: 120, height: 2, background: tokens.gold, marginBottom: 40 }} />
        <div style={{ fontSize: 96, lineHeight: 1.05, color: tokens.ivory }}>Seif Eddine Douida</div>
        <div style={{ display: 'flex', fontSize: 56, lineHeight: 1.2, color: tokens.parchment, marginTop: 28 }}>
          AI that&nbsp;<span style={{ color: tokens['crimson-bright'] }}>shows</span>&nbsp;its work.
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Fraunces', data: fraunces, weight: 500, style: 'normal' }] },
  );
}
