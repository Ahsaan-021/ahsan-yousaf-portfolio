import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL } from '@/lib/seo'
import { CATEGORIES, CAT_DESC, catSlug, catFromSlug, postsByCategory } from '@/lib/posts'
import { SplitLines } from '@/components/Reveal'
import BlogCard from '@/components/BlogCard'
import BlogCats from '@/components/BlogCats'
import StartNow from '@/components/StartNow'

export const dynamicParams = false
export const generateStaticParams = () => CATEGORIES.map((c) => ({ slug: catSlug(c) }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = catFromSlug((await params).slug)
  if (!c) return {}
  const url = `/blog/category/${catSlug(c)}`
  return { title: `${c} Articles`, description: CAT_DESC[c], alternates: { canonical: url }, openGraph: { title: `${c} Articles | Ahsan Yousaf`, description: CAT_DESC[c], url, type: 'website', images: [{ url: '/og.jpg', width: 1200, height: 630 }] } }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = catFromSlug((await params).slug)
  if (!c) notFound()
  const posts = postsByCategory(c)
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
    { '@type': 'ListItem', position: 3, name: c, item: `${SITE_URL}/blog/category/${catSlug(c)}` }] }
  return (
    <main id="top" className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="section page-head"><div className="wrap">
        <SplitLines as="h1" className="display huge" lines={[c, 'articles']} />
        <p className="lead page-lead">{CAT_DESC[c]}</p>
        <BlogCats active={c} />
      </div></section>
      <section className="section page-body"><div className="wrap">
        {posts.length ? <div className="bgrid">{posts.map((p) => <BlogCard key={p.slug} post={p} />)}</div> : <p className="lead">New {c} articles are on the way.</p>}
        <StartNow />
      </div></section>
    </main>
  )
}
