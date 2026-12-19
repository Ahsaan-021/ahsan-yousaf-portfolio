import Link from 'next/link'
import { CATEGORIES, catSlug } from '@/lib/posts'
export default function BlogCats({ active }: { active?: string }) {
  return (
    <nav className="bcats" aria-label="Categories">
      <Link href="/blog" className={'bcat' + (!active ? ' on' : '')}>All</Link>
      {CATEGORIES.map((c) => <Link key={c} href={`/blog/category/${catSlug(c)}`} className={'bcat' + (active === c ? ' on' : '')}>{c}</Link>)}
    </nav>
  )
}
