'use client';

import { Analytics } from '@vercel/analytics/next';
import { dropOwnVisits } from '@/lib/analytics';

// Vercel Web Analytics (page views), minus Seif's own visits. See src/lib/analytics.ts.
export function SiteAnalytics() {
  return <Analytics beforeSend={(event) => dropOwnVisits(event, window.localStorage, window.location.href)} />;
}
