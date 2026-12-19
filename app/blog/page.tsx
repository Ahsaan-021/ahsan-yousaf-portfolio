import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/seo'
import { POSTS } from '@/lib/posts'
import { SplitLines } from '@/components/Reveal'
import BlogCard from '@/components/BlogCard'
import BlogCats from '@/components/BlogCats'
import StartNow from '@/components/StartNow'

export const metadata: Metadata = {
  title: 'Blog: Shopify, WordPress, Wix & Next.js Guides',
  description: 'Practical guides on Shopify speed, Figma to Shopify, WordPress and Elementor, Wix, Next.js and SEO, written by web developer Ahsan Yousaf.',
  alternates: { canonical: '/blog' },
  openGraph: { title: 'Blog | Ahsan Yousaf', description: 'Practical guides on Shopify, WordPress, Wix, Next.js and SEO.', url: '/blog', type: 'website', images: [{ url: '/og.jpg', width: 1200, height: 630 }] }
}

export default function BlogPage() {
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Blog', name: 'Ahsan Yousaf Blog', url: `${SITE_URL}/blog`, author: { '@id': `${SITE_URL}/#person` } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` }] }
  ] }
  return (
    <main id="top" className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="section page-head"><div className="wrap">
        <SplitLines as="h1" className="display huge" lines={['The', 'blog']} />
        <p className="lead page-lead">Practical guides on Shopify, WordPress, Wix, Next.js and SEO.</p>
        <BlogCats />
      </div></section>
      <section className="section page-body"><div className="wrap">
        <div className="bgrid">{POSTS.map((p) => <BlogCard key={p.slug} post={p} />)}</div>
        <StartNow />
      </div></section>
    </main>
  )
}
