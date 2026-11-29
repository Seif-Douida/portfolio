import type { MetadataRoute } from 'next';
import { caseStudies } from '@content/case-studies';
import { siteUrl } from '@/lib/site-url';

// The homepage and every case study.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...Object.keys(caseStudies).map((slug) => `/projects/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
