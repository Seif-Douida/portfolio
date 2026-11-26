import { Fraunces, Inter } from 'next/font/google';

// Static weights only: Fraunces 500 for headings (20 px and up), Inter 400 for everything else.
export const fraunces = Fraunces({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  variable: '--font-fraunces',
});

export const inter = Inter({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-inter',
});
