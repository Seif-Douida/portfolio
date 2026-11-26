// The eight brand colours. Mirrors the token block in src/app/globals.css (a unit test keeps them equal).
// Use these only where CSS variables can't reach, such as the generated share image.
export const tokens = {
  ink: '#15100F',
  card: '#1E1716',
  border: '#3A2A2E',
  crimson: '#C8102E',
  'crimson-bright': '#E0173F',
  gold: '#C9A24B',
  ivory: '#F5EEE2',
  parchment: '#D9CFC0',
} as const;

export type TokenName = keyof typeof tokens;
