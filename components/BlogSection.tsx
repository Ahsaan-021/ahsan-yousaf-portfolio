import Link from 'next/link'
import { POSTS } from '@/lib/posts'
import { SplitLines, Reveal } from './Reveal'
import BlogCard from './BlogCard'
import StartNow from './StartNow'

export default function BlogSection() {
  return (
    <section className="section blog-sec" id="blog">
      <div className="wrap">
        <div className="work-head">
          <SplitLines as="h2" className="display" lines={['Latest', 'articles']} />
          <p className="lead">Practical guides on Shopify, WordPress, Wix, Next.js and SEO.</p>
        </div>
        <Reveal><div className="bgrid">{POSTS.slice(0, 3).map((p) => <BlogCard key={p.slug} post={p} />)}</div></Reveal>
        <StartNow><Link href="/blog" className="btn btn-ghost"><span>View all articles</span></Link></StartNow>
      </div>
    </section>
  )
}
