import type { Metadata } from 'next'
import ProjectGrid from '@/components/ProjectGrid'
import { PROJECTS } from '@/lib/data'
import { SplitLines } from '@/components/Reveal'
import { BrandChip } from '@/lib/icons'

export const metadata: Metadata = {
  title: 'All Projects | Ahsan Yousaf',
  description: 'Shopify, WordPress, Next.js and Wix websites and online stores built by Ahsan Yousaf. Filter by platform and explore every project.',
  alternates: { canonical: '/work' }
}

export default function WorkPage() {
  return (
    <main id="top" className="page">
      <section className="section page-head">
        <div className="wrap">
          <p className="label"><span className="dot" /> Portfolio</p>
          <SplitLines as="h1" className="display huge" lines={['All projects', <><em>{PROJECTS.length}</em> and counting</>]} />
          <p className="lead page-lead">Online stores, business websites and web apps. Pick a platform to filter, hover a card to scroll through the site, and open it for the full page.</p>
          <div className="page-ico">{['Shopify', 'WordPress', 'Next.js', 'Wix', 'Webflow', 'Framer', 'Figma', 'Elementor'].map((n) => (<BrandChip key={n} name={n} size={22} />))}</div>
        </div>
      </section>
      <section className="section work page-body">
        <div className="wrap"><ProjectGrid /></div>
      </section>
    </main>
  )
}
