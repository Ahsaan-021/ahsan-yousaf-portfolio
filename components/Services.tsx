'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SERVICES } from '@/lib/data'
import { Reveal, SplitLines } from './Reveal'
import { BrandIcon } from '@/lib/icons'
import StartNow from './StartNow'

const GLYPH: Record<string, string> = { CMS: 'M4 5h16v4H4zM4 11h10v8H4zM16 11h4v8h-4z', Design: 'M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6L12 16.7 6.6 19.6l1.2-6L3.3 9.4l6.1-.8z', Redesign: 'M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z', CRO: 'M3 17l6-6 4 4 8-8v5h2V4h-8v2h5l-6 6-4-4-8 8z' }
function SvcIcon({ name }: { name: string }) {
  if (name === 'Speed') return <svg width="26" height="26" viewBox="0 0 24 24" fill="#FF4A1C" aria-hidden><path d="M13 2 4 14h6l-1 8 9-12h-6z" /></svg>
  if (GLYPH[name]) return <svg width="26" height="26" viewBox="0 0 24 24" fill="#FF4A1C" aria-hidden><path d={GLYPH[name]} /></svg>
  return <BrandIcon name={name} size={26} />
}
const GROUPS = [
  { key: 'platform', title: 'Platforms I build on' },
  { key: 'service', title: 'How I can help' }
]

export default function Services() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="services" className="section services alt">
      <div className="wrap">
        <div className="services-grid">
          <div className="services-intro">
            <SplitLines className="display" lines={['What I can', 'do for you']} />
            <Reveal delay={0.1}>
              <p className="lead">From a brand-new website or a redesign to a store that converts better, I take care of the design-to-code work so you can focus on your business.</p>
            </Reveal>
          </div>

        <div className="acc-groups">
          {GROUPS.map((g) => {
            const list = SERVICES.map((s, idx) => ({ s, idx })).filter((x) => x.s.group === g.key)
            return (
              <div key={g.key} className="acc-group">
                <h3 className="acc-gtitle">{g.title}</h3>
                <div className="acc" role="list">
                  {list.map(({ s, idx }, n) => {
                    const isOpen = open === idx
                    return (
                      <div key={s.title} className={`acc-item ${isOpen ? 'is-open' : ''}`} role="listitem">
                        <button className="acc-head" onClick={() => setOpen(isOpen ? null : idx)} aria-expanded={isOpen} aria-controls={`svc-${idx}`} data-cursor="link">
                          <span className="acc-n">{String(n + 1).padStart(2, '0')}</span>
                          <span className="acc-title"><SvcIcon name={s.icon} />{s.title}</span>
                          <span className="acc-plus" aria-hidden><i /><i /></span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div id={`svc-${idx}`} className="acc-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
                              <div className="acc-inner">
                                <p>{s.desc}</p>
                                <ul>{s.points.map((p) => (<li key={p}>{p}</li>))}</ul>
                                <div className="tags">{s.tags.map((t) => (<span key={t} className="pill">{t}</span>))}</div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
        </div>
        <StartNow />
      </div>
    </section>
  )
}
