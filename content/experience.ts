// Experience (from the CV; the work is private, so no swords) and the five "How I work" rules
// (word for word from the mockup and the brand guide's copy bank).
export type Role = { role: string; org: string; place: string; dates: string; bullets: string[] };

export const experience: Role[] = [
  {
    role: 'AI Engineer',
    org: 'AIUNIVERS',
    place: 'Algiers · hybrid',
    dates: 'JUN 2024 — NOW',
    bullets: [
      'I built a production computer vision pipeline that checks identity photos against the ICAO biometric standard: image quality, facial feature extraction and a conformance score, across large identity datasets.',
      'I co-designed a multi-agent legal AI system for Algerian law in a team of four. I built the document ingestion and the knowledge graph its answers are grounded in.',
      'I tuned the vector index and retrieval settings to stay under 20 ms under concurrent load.',
    ],
  },
];

export const principles: string[] = [
  'I design the whole system, not just the model.',
  'I take the mask off the black box. Nothing is trusted until something checks it.',
  'I measure before I believe, even when it means deleting my own work.',
  'I build for the day it breaks: fallbacks, limits, guardrails.',
  'I ship. A demo you can click beats a slide you can read.',
];
