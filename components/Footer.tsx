import NavLink from './NavLink'
import { NAV, SITE } from '@/lib/data'
import Clock from './Clock'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-col">
            <p className="label">Navigate</p>
            <NavLink href="/">Home</NavLink>
            {NAV.map((n) => (<NavLink key={n.href} href={n.href}>{n.label}</NavLink>))}
          </div>
          <div className="footer-col">
            <p className="label">Services</p>
            <NavLink href="/#services">Web design &amp; development</NavLink>
            <NavLink href="/#services">Local &amp; international e-commerce</NavLink>
            <NavLink href="/#services">Social media marketing</NavLink>
            <NavLink href="/#services">Web apps</NavLink>
          </div>
          <div className="footer-col">
            <p className="label">Connect</p>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
          <div className="footer-col">
            <p className="label">Contact</p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
            <Clock className="muted" />
            <span className="muted footer-copy">© {new Date().getFullYear()} Ahsan Yousaf</span>
          </div>
        </div>
        <div className="footer-name-wrap" aria-hidden><p className="footer-name">Ahsan Yousaf</p></div>
      </div>
    </footer>
  )
}
