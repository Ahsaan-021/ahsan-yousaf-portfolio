import type { Metadata } from 'next'
import StartNow from '@/components/StartNow'
import ProjectGrid from '@/components/ProjectGrid'
import { SplitLines } from '@/components/Reveal'
import { BrandChip } from '@/lib/icons'
import { PROJECTS } from '@/lib/data'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Shopify, WordPress & Next.js Projects',
  description: 'Featured Shopify, WordPress, Wix and Next.js websites and online stores built by Ahsan Yousaf, from 400+ projects delivered.',
  alternates: { canonical: '/work' },
  openGraph: { title: 'Featured Projects | Ahsan Yousaf', description: 'Shopify, WordPress, Wix and Next.js websites and online stores built by Ahsan Yousaf.', url: '/work', type: 'website', images: [{ url: '/og.jpg', width: 1200, height: 630 }] }
}

export default function WorkPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', name: 'Featured projects by Ahsan Yousaf', url: `${SITE_URL}/work`, isPartOf: { '@id': `${SITE_URL}/#website` } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` }] },
      { '@type': 'ItemList', itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'CreativeWork', name: p.title, description: p.description, image: `${SITE_URL}/work/${p.slug}.webp`, creator: { '@id': `${SITE_URL}/#person` } } })) }
    ]
  }
  return (
    <main id="top" className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="section page-head">
        <div className="wrap">
          
          <SplitLines as="h1" className="display huge" lines={['Featured', 'projects']} />
          <p className="lead page-lead">A selection from 400+ projects delivered. New work is added regularly.</p>
          <div className="page-ico">{['Shopify', 'WordPress', 'Wix', 'Next.js'].map((n) => (<BrandChip key={n} name={n} size={22} />))}</div>
        </div>
      </section>
      <section className="section work page-body">
        <div className="wrap"><ProjectGrid /><StartNow /></div>
      </section>
    </main>
  )
}
