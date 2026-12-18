'use client'
import { NAV, SITE } from '@/lib/data'
import { scrollToId } from '@/lib/utils'
import Clock from './Clock'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-col">
            <p className="label">Navigate</p>
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id) }} data-cursor="link">{n.label}</a>
            ))}
          </div>
          <div className="footer-col">
            <p className="label">Connect</p>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={SITE.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={SITE.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a href={SITE.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <div className="footer-col">
            <p className="label">Contact</p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
            <Clock className="muted" />
          </div>
          <button className="to-top" onClick={() => scrollToId('top')} aria-label="Back to top" data-cursor="link">
            <span>↑</span>
          </button>
        </div>
        <p className="footer-name" aria-hidden>Ahsan Yousaf</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ahsan Yousaf. All rights reserved.</span>
          <span>Built with Next.js, deployed on Vercel</span>
        </div>
      </div>
    </footer>
  )
}
