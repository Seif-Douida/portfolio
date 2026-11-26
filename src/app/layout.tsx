import type { Metadata } from 'next';
import { fraunces, inter } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Seif Eddine Douida',
  description: 'AI engineer in Manchester. AI that shows its work.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen bg-ink text-ivory font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-card focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
