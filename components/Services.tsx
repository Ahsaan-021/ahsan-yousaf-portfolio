'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SERVICES } from '@/lib/data'
import { Reveal, SplitLines } from './Reveal'
import Link from 'next/link'
import { BrandChip } from '@/lib/icons'

const ICONS = ['Shopify', 'Next.js', 'WordPress', 'Wix', '']

export default function Services() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="services" className="section services">
      <div className="wrap services-grid">
        <div className="services-intro">
          <p className="label"><span className="dot" /> Services</p>
          <SplitLines className="display" lines={['What', <>I can <em>do</em></>, 'for you']} />
          <Reveal delay={0.2}>
            <p className="lead">From a single landing page to a full online store, I take care of the design-to-code work so you can focus on your business.</p>
            <Link href="/contact" className="btn btn-accent" data-cursor="link"><span>Discuss your project</span><span className="arrow">→</span></Link>
          </Reveal>
        </div>

        <div className="acc" role="list">
          {SERVICES.map((s, i) => {
            const isOpen = open === i
            return (
              <Reveal key={s.title} delay={i * 0.05} y={30}>
                <div className={`acc-item ${isOpen ? 'is-open' : ''}`} role="listitem">
                  <button className="acc-head" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`svc-${i}`} data-cursor="link">
                    <span className="acc-n">0{i + 1}</span>
                    <span className="acc-title">{ICONS[i] ? <BrandChip name={ICONS[i]} size={22} /> : <span className="chip-ico" style={{ width: 34, height: 34 }} aria-hidden><svg width="20" height="20" viewBox="0 0 24 24" fill="#FF4A1C"><path d="M13 2 4 14h6l-1 8 9-12h-6z" /></svg></span>}{s.title}</span>
                    <span className="acc-plus" aria-hidden><i /><i /></span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`svc-${i}`}
                        className="acc-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                      >
                        <div className="acc-inner">
                          <p>{s.desc}</p>
                          <ul>{s.points.map((p) => (<li key={p}>{p}</li>))}</ul>
                          <div className="tags">{s.tags.map((t) => (<span key={t} className="pill">{t}</span>))}</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
