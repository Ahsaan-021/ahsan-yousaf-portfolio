import type { Metadata } from 'next'
import StartNow from '@/components/StartNow'
import ProjectGrid from '@/components/ProjectGrid'
import { SplitLines } from '@/components/Reveal'
import { BrandChip } from '@/lib/icons'

export const metadata: Metadata = {
  title: 'Featured Projects | Ahsan Yousaf',
  description: 'Featured Shopify, WordPress, Wix and Next.js websites and online stores built by Ahsan Yousaf, from 400+ projects delivered.',
  alternates: { canonical: '/work' }
}

export default function WorkPage() {
  return (
    <main id="top" className="page">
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
