import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE_URL } from '@/lib/seo'
import { POSTS, getPost, relatedPosts, catSlug, headingId, readingMinutes, fmtDate } from '@/lib/posts'
import BlogCard from '@/components/BlogCard'
import PostCover from '@/components/PostCover'
import Figure from '@/components/Figure'
import ShareBar from '@/components/ShareBar'
import TocLink from '@/components/TocLink'
import StartNow from '@/components/StartNow'

export const dynamicParams = false
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug)
  if (!p) return {}
  const url = `/blog/${p.slug}`
  return { title: p.title, description: p.excerpt, keywords: p.keywords, alternates: { canonical: url },
    openGraph: { title: p.title, description: p.excerpt, url, type: 'article', publishedTime: p.date, modifiedTime: p.updated || p.date, authors: ['Ahsan Yousaf'], images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title: p.title, description: p.excerpt } }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug)
  if (!p) notFound()
  const rel = relatedPosts(p)
  const toc = p.body.filter((b) => b.t === 'h2') as { t: 'h2'; text: string }[]
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.date, dateModified: p.updated || p.date, keywords: p.keywords.join(', '), articleSection: p.category,
      mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`, image: `${SITE_URL}/og.jpg`, author: { '@id': `${SITE_URL}/#person` }, publisher: { '@id': `${SITE_URL}/#person` } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: p.title, item: `${SITE_URL}/blog/${p.slug}` }] }
  ] }
  return (
    <main id="top" className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article>
        <header className="section page-head"><div className="wrap post-head">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><Link href={`/blog/category/${catSlug(p.category)}`}>{p.category}</Link></nav>
          <h1 className="post-title">{p.title}</h1>
          <p className="lead page-lead">{p.excerpt}</p>
          <div className="bc-meta"><span>By Ahsan Yousaf</span><span>{fmtDate(p.date)}</span><span>{readingMinutes(p)} min read</span></div>
          <ShareBar title={p.title} path={`/blog/${p.slug}`} />
        </div></header>
        <div className="wrap post-cover-wrap"><PostCover post={p} large /></div>
        <div className="wrap post-wrap">
          <aside className="post-toc" aria-label="Contents"><strong>In this article</strong>{toc.map((h) => <TocLink key={h.text} id={headingId(h.text)}>{h.text}</TocLink>)}</aside>
          <div className="prose">
            {p.body.map((b, k) => {
              if (b.t === 'h2') return <h2 key={k} id={headingId(b.text)}>{b.text}</h2>
              if (b.t === 'h3') return <h3 key={k}>{b.text}</h3>
              if (b.t === 'p') return <p key={k}>{b.text}</p>
              if (b.t === 'ul') return <ul key={k}>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>
              if (b.t === 'ol') return <ol key={k}>{b.items.map((i) => <li key={i}>{i}</li>)}</ol>
              if (b.t === 'fig') return <Figure key={k} b={b} />
              return <aside key={k} className="tip"><p>{b.text}</p><Link href="/contact" className="btn btn-accent"><span>Talk to me</span><span className="arrow">→</span></Link></aside>
            })}
            <div className="post-end"><strong>Share this article</strong><ShareBar title={p.title} path={`/blog/${p.slug}`} /></div>
          </div>
        </div>
      </article>
      <section className="section"><div className="wrap">
        <h2 className="rel-h">Keep reading</h2>
        <div className="bgrid">{rel.map((r) => <BlogCard key={r.slug} post={r} />)}</div>
        <StartNow />
      </div></section>
    </main>
  )
}
