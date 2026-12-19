'use client'
import LogoMark from '@/components/LogoMark'
import { useEffect, useState, useCallback } from 'react'
import { flushSync } from 'react-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { NAV, SITE } from '@/lib/data'
import { lockScroll, scrollToId } from '@/lib/utils'
import Clock from './Clock'

function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')

  useEffect(() => {
    setTheme((document.documentElement.getAttribute('data-theme') as 'light' | 'dark') || 'dark')
  }, [])

  const apply = (next: 'light' | 'dark') => {
    document.documentElement.setAttribute('data-theme', next)
    try { localStorage.setItem('ay-theme', next) } catch (e) {}
    flushSync(() => setTheme(next))
  }

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const doc = document as any
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!doc.startViewTransition || reduce) return apply(next)
    const rect = e.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const t = doc.startViewTransition(() => apply(next))
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(.76,0,.24,1)', pseudoElement: '::view-transition-new(root)' }
      )
    })
  }

  return (
    <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} data-cursor="link">
      <AnimatePresence mode="wait" initial={false}>
        <motion.svg
          key={theme}
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {theme === 'dark' ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          ) : (
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          )}
        </motion.svg>
      </AnimatePresence>
    </button>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    if (open) return
    if (y > prev && y > 160) setHidden(true)
    else if (y < prev) setHidden(false)
  })

  const close = useCallback(() => {
    setOpen(false)
  }, [])

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  const pathname = usePathname()
  const router = useRouter()

  const go = (href: string) => {
    const wait = open ? 650 : 0
    setOpen(false)
    const [path, hash] = href.split('#')
    const target = path || '/'
    setTimeout(() => {
      if (pathname === target) {
        if (hash) scrollToId(hash)
        else scrollToId('top')
      } else router.push(href)
    }, wait)
  }
  const nav = (href: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    e.preventDefault()
    go(href)
  }

  return (
    <>
      <motion.header
        className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}
        animate={{ y: hidden && !open ? '-110%' : 0 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="header-in">
          <Link href="/" className="logo" onClick={nav('/')} data-cursor="link" aria-label="Ahsan Yousaf, home">
            <LogoMark className="logo-mark" />
            <span className="logo-text">Ahsan Yousaf<sup>®</sup></span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {NAV.map((n, i) => (
              <Link key={n.href} href={n.href} className={`nav-link ${pathname === n.href ? 'is-current' : ''}`} onClick={nav(n.href)}>
                <span className="nav-roll"><span>{n.label}</span><span aria-hidden>{n.label}</span></span>
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <Link href="/contact" className="btn btn-sm btn-accent header-cta" onClick={nav('/contact')}>
              <span>Let&apos;s talk</span>
            </Link>
            <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} data-cursor="link">
              <span className="burger-label">
                <span>Menu</span>
                <span aria-hidden>Close</span>
              </span>
              <span className="burger-lines" aria-hidden><i /><i /></span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 2.4rem) 2.6rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2.4rem) 2.6rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.4rem) 2.6rem)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu-in">
              <ul className="menu-links">
                {[{ href: '/', label: 'Home' }, ...NAV].map((n, i) => (
                  <li key={n.href}>
                    <span className="mask">
                      <motion.a
                        href={n.href}
                        onClick={nav(n.href)}
                        initial={{ y: '110%' }}
                        animate={{ y: 0, transition: { delay: 0.35 + i * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
                        exit={{ y: '110%', transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] } }}
                        data-cursor="link"
                      >
                        <small>0{i}</small>
                        {n.label}
                      </motion.a>
                    </span>
                  </li>
                ))}
              </ul>
              <motion.div
                className="menu-foot"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.7 } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                <div>
                  <p className="label">Say hello</p>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
                </div>
                <div>
                  <p className="label">Social</p>
                  <a href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                  <a href={SITE.instagram} target="_blank" rel="noreferrer">Instagram</a>
                  <a href={SITE.facebook} target="_blank" rel="noreferrer">Facebook</a>
                </div>
                <div>
                  <p className="label">Local time</p>
                  <Clock />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
