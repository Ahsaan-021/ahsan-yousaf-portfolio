import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'
export default function sitemap(): MetadataRoute.Sitemap {
  const last = new Date('2026-12-19')
  return [
    { url: SITE_URL, lastModified: last, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/work`, lastModified: last, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: last, changeFrequency: 'yearly', priority: 0.6 }
  ]
}
