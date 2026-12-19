import Link from 'next/link'
import { BrandIcon } from '@/lib/icons'
import { Post, readingMinutes, fmtDate } from '@/lib/posts'

export function CatIcon({ cat, size = 44 }: { cat: string; size?: number }) {
  if (cat === 'SEO & Speed') return <span className="bc-seo" style={{ fontSize: size * 0.8 }} aria-hidden>↗</span>
  return <BrandIcon name={cat} size={size} />
}

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="bcard" data-cursor="link">
      <div className="bc-cover"><CatIcon cat={post.category} /><span className="bc-cat">{post.category}</span></div>
      <div className="bc-body">
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="bc-meta"><span>{fmtDate(post.date)}</span><span>{readingMinutes(post)} min read</span></div>
      </div>
    </Link>
  )
}
