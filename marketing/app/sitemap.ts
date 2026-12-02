import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/about/', '/sample-life-story/', '/contact/'].map(path => ({ url: `https://reminising.com${path}` }));
}
