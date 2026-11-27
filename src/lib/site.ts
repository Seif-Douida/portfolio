// Site-wide details. The email was copied from the contact draft, never retyped.
export const site = {
  name: 'Seif Eddine Douida',
  email: 'seifeddine.douida@gmail.com',
  linkedin: 'https://www.linkedin.com/in/seif-douida-844967253/',
  github: 'https://github.com/Seif-Douida',
  location: 'Manchester, UK',
  hasAboutPage: false,
} as const;

export type NavItem = { label: string; href: string };

// The header's section links, in page order. About joins once its page exists.
export function navItems(): NavItem[] {
  return [
    { label: 'Projects', href: '/#projects' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Research', href: '/#research' },
    ...(site.hasAboutPage ? [{ label: 'About', href: '/about' }] : []),
    { label: 'Contact', href: '/#contact' },
  ];
}
