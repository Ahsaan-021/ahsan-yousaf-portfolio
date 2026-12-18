import Link from 'next/link'
import { SITE } from '@/lib/data'
import { BrandIcon } from '@/lib/icons'
import { Reveal, SplitLines } from './Reveal'

export default function ContactCta() {
  return (
    <section className="section cta">
      <div className="wrap">
        <p className="label"><span className="dot" /> Contact</p>
        <SplitLines className="display huge" lines={['Have a project', <>in mind? <em>Let&apos;s talk.</em></>]} />
        <Reveal delay={0.15}>
          <div className="cta-row">
            <Link href="/contact" className="btn btn-accent btn-lg" data-cursor="link"><span>Start a project</span><span className="arrow">→</span></Link>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-wa btn-lg" data-cursor="link"><BrandIcon name="WhatsApp" size={20} mono /><span>WhatsApp me</span></a>
            <a href={`mailto:${SITE.email}`} className="cta-mail" data-cursor="link">{SITE.email}</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
