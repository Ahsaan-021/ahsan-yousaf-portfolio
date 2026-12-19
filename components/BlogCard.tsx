import Link from 'next/link'
import PostCover from './PostCover'
import { Post, readingMinutes, fmtDate } from '@/lib/posts'

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="bcard" data-cursor="link">
      <PostCover post={post} />
      <div className="bc-body">
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="bc-meta"><span>{fmtDate(post.date)}</span><span>{readingMinutes(post)} min read</span></div>
      </div>
    </Link>
  )
}
