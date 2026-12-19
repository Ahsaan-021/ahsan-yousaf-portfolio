import { BrandIcon } from '@/lib/icons'
import type { Post } from '@/lib/posts'

const HUE: Record<string, string> = { Shopify: '#95BF47', WordPress: '#21759B', Wix: '#0C6EFC', 'Next.js': '#888888', 'SEO & Speed': '#FF5A1F', 'Web Design': '#EC4899', CRO: '#F59E0B', 'AI Tools': '#8B5CF6' }
const GLYPH: Record<string, string> = { 'SEO & Speed': '↗', 'Web Design': '◧', CRO: '%', 'AI Tools': '✦' }

export default function PostCover({ post, large = false }: { post: Post; large?: boolean }) {
  const c = HUE[post.category] || '#FF5A1F'
  const glyph = GLYPH[post.category]
  return (
    <div className={'pcover' + (large ? ' is-large' : '')} style={{ ['--pc' as string]: c }} role="img" aria-label={`${post.category} illustration: ${post.title}`}>
      <div className="pc-win">
        <div className="pc-bar"><i /><i /><i /><span /></div>
        <div className="pc-body">
          <div className="pc-hero"><b /><b /><b className="s" /></div>
          <div className="pc-cols"><u /><u /><u /></div>
        </div>
      </div>
      <div className="pc-badge">{glyph ? <span className="bc-seo" style={{ fontSize: large ? 56 : 34 }} aria-hidden>{glyph}</span> : <BrandIcon name={post.category} size={large ? 64 : 40} />}</div>
      {post.coverText ? <span className="pc-text">{post.coverText}</span> : null}
      <span className="bc-cat">{post.category}</span>
    </div>
  )
}
