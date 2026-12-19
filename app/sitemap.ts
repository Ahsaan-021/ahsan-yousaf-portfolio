import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'
import { POSTS, CATEGORIES, catSlug } from '@/lib/posts'
export default function sitemap(): MetadataRoute.Sitemap {
  const last = new Date('2026-12-19')
  return [
    { url: SITE_URL, lastModified: last, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/work`, lastModified: last, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: last, changeFrequency: 'weekly', priority: 0.8 },
    ...CATEGORIES.map((c) => ({ url: `${SITE_URL}/blog/category/${catSlug(c)}`, lastModified: last, changeFrequency: 'weekly' as const, priority: 0.5 })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.updated || p.date), changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${SITE_URL}/contact`, lastModified: last, changeFrequency: 'yearly', priority: 0.6 }
  ]
}
