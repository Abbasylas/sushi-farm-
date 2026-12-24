import type { MetadataRoute } from 'next';
import { capturedOn } from '@/lib/menu';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site}/`, lastModified: capturedOn }];
}
