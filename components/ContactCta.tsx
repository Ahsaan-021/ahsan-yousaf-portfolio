import Link from 'next/link'
import { SITE } from '@/lib/data'
import { BrandIcon } from '@/lib/icons'
import { Reveal, SplitLines } from './Reveal'
import SecBar from './SecBar'

export default function ContactCta() {
  return (
    <section className="section cta">
      <div className="wrap">
        <SecBar n="05" name="Contact" right="Let's work together" />
        <SplitLines className="display huge" lines={['Have a project?', 'Let\u2019s talk.']} />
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
