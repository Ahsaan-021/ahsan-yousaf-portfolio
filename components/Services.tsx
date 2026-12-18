'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SERVICES } from '@/lib/data'
import { Reveal, SplitLines } from './Reveal'
import Link from 'next/link'
import { BrandIcon } from '@/lib/icons'
import SecBar from './SecBar'

const ICONS = ['Shopify', 'Next.js', 'WordPress', 'Wix', '']

export default function Services() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="services" className="section services alt">
      <div className="wrap">
        <SecBar n="02" name="Services" right="What I do" />
        <SplitLines className="display" lines={['What I can', 'do for you']} />
        <div className="services-grid">
          <div className="services-intro">
            <Reveal delay={0.1}>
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
                    <span className="acc-title">{ICONS[i] ? <BrandIcon name={ICONS[i]} size={26} /> : <svg width="26" height="26" viewBox="0 0 24 24" fill="#FF4A1C" aria-hidden><path d="M13 2 4 14h6l-1 8 9-12h-6z" /></svg>}{s.title}</span>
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
      </div>
    </section>
  )
}
