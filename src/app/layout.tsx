import type { Metadata } from 'next';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { fraunces, inter } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Seif Eddine Douida',
  description: 'AI engineer in Manchester. AI that shows its work.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} antialiased`}>
      <body className="relative min-h-screen bg-ink font-sans text-ivory">
        <a
          href="#main"
          data-skip-link=""
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-control focus:bg-card focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        {/* overflow-x: clip keeps the glows from widening the page without making a scroll box. */}
        <main id="main" className="overflow-x-clip">
          {children}
        </main>
        <SiteFooter />
        <RevealOnScroll />
      </body>
    </html>
  );
}
