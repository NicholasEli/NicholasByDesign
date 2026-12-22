/**
 * Canonical sitemap containing public, indexable page routes.
 */
import type { MetadataRoute } from 'next';

import { site } from '../data/site';

/**
 * List public pages without redirects, API routes, or editor-only previews.
 * @returns The current set of canonical public page URLs.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url.href },
    { url: new URL('/apps', site.url).href },
    { url: new URL('/apps/dots', site.url).href },
    { url: new URL('/apps/links', site.url).href },
    { url: new URL('/apps/playbook', site.url).href },
    { url: new URL('/apps/grids', site.url).href },
    { url: new URL('/apps/happy-hour', site.url).href },
    { url: new URL('/apps/local-legends', site.url).href }
  ];
}
