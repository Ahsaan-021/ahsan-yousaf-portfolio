import type { Metadata } from 'next'
import { SITE } from '@/lib/data'
import { BrandIcon } from '@/lib/icons'
import ContactForm from '@/components/ContactForm'
import Clock from '@/components/Clock'
import { Reveal, SplitLines } from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Contact: Start Your Web Project',
  description: 'Start a project with Ahsan Yousaf. Email, call or message on WhatsApp to talk about your Shopify, WordPress, Next.js or Wix website.',
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact Ahsan Yousaf', description: 'Talk about your Shopify, WordPress, Next.js or Wix website.', url: '/contact', type: 'website', images: [{ url: '/og.jpg', width: 1200, height: 630 }] }
}

const CHANNELS = [
  { name: 'WhatsApp', label: 'WhatsApp', value: 'Message me directly', href: SITE.whatsapp, hex: '25D366' },
  { name: 'Email', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, hex: 'EA4335' },
  { name: 'LinkedIn', label: 'LinkedIn', value: 'Connect with me', href: SITE.linkedin, hex: '0A66C2' },
  { name: 'Instagram', label: 'Instagram', value: '@ahsaan_yousaf22', href: SITE.instagram, hex: 'E4405F' },
  { name: 'Facebook', label: 'Facebook', value: 'ahsaanyousaf22', href: SITE.facebook, hex: '0866FF' }
]

export default function ContactPage() {
  return (
    <main id="top" className="page">
      <section className="section page-head contact-head">
        <div className="wrap">
          
          <SplitLines as="h1" className="display huge" lines={['Let\u2019s build', <>something <em>great.</em></>]} />
          <p className="lead page-lead">Tell me about your project, goals and timeline. I usually reply within a day.</p>
        </div>
      </section>

      <section className="section contact-body">
        <div className="wrap contact-grid">
          <div className="contact-info">
            <Reveal>
              <ul className="channels">
                {CHANNELS.map((c) => (
                  <li key={c.name}>
                    <a className="channel" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" data-cursor="link" style={{ ['--brand' as any]: `#${c.hex}` }}>
                      <span className="channel-ico"><BrandIcon name={c.name} size={22} mono /></span>
                      <span className="channel-text"><small>{c.label}</small><strong>{c.value}</strong></span>
                      <span className="channel-arrow" aria-hidden>↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="info-card">
                <div><p className="label">Phone</p><a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></div>
                <div><p className="label">Local time</p><Clock /></div>
              </div>
            </Reveal>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  )
}
