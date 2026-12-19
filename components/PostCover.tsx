import { BrandIcon } from '@/lib/icons'
import type { Post } from '@/lib/posts'

const HUE: Record<string, string> = { Shopify: '#95BF47', WordPress: '#21759B', Wix: '#0C6EFC', 'Next.js': '#888888', 'SEO & Speed': '#FF5A1F' }

export default function PostCover({ post, large = false }: { post: Post; large?: boolean }) {
  const c = HUE[post.category] || '#FF5A1F'
  const seo = post.category === 'SEO & Speed'
  return (
    <div className={'pcover' + (large ? ' is-large' : '')} style={{ ['--pc' as string]: c }} role="img" aria-label={`${post.category} illustration: ${post.title}`}>
      <div className="pc-win">
        <div className="pc-bar"><i /><i /><i /><span /></div>
        <div className="pc-body">
          <div className="pc-hero"><b /><b /><b className="s" /></div>
          <div className="pc-cols"><u /><u /><u /></div>
        </div>
      </div>
      <div className="pc-badge">{seo ? <span className="bc-seo" aria-hidden>↗</span> : <BrandIcon name={post.category} size={large ? 64 : 40} />}</div>
      <span className="bc-cat">{post.category}</span>
    </div>
  )
}
