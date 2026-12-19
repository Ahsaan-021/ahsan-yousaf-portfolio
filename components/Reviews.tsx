'use client'
import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { REVIEWS } from '@/lib/reviews'
import { Reveal, SplitLines } from './Reveal'

export default function Reviews() {
  const ref = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const n = REVIEWS.length
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const on = () => {
      const c = el.children[0] as HTMLElement | undefined
      if (!c) return
      setI(Math.round(el.scrollLeft / (c.offsetWidth + 16)))
    }
    el.addEventListener('scroll', on, { passive: true })
    return () => el.removeEventListener('scroll', on)
  }, [])
  const go = (d: number) => {
    const el = ref.current
    const c = el?.children[0] as HTMLElement | undefined
    if (el && c) el.scrollBy({ left: d * (c.offsetWidth + 16), behavior: 'smooth' })
  }
  return (
    <section className="section reviews" id="reviews">
      <div className="wrap">
        <div className="rv-head">
          <SplitLines as="h2" className="display" lines={['Client', 'reviews']} />
          {n ? <div className="rv-arrows">
            <button className="rv-btn" aria-label="Previous review" onClick={() => go(-1)}>←</button>
            <button className="rv-btn" aria-label="Next review" onClick={() => go(1)}>→</button>
          </div> : null}
        </div>
        {!n ? (
          <Reveal><div className="rv-empty"><p className="lead">Client reviews are being collected from my recent projects and will appear here soon.</p><Link href="/contact" className="btn btn-ghost"><span>Work with me</span></Link></div></Reveal>
        ) : (
        <Reveal>
          <div className="rv-track" ref={ref}>
            {REVIEWS.map((r, k) => (
              <figure className="rv-card" key={k}>
                {r.rating ? <div className="rv-stars" aria-label={`${r.rating} out of 5`}>{'★'.repeat(r.rating)}</div> : null}
                <blockquote>{r.text}</blockquote>
                <figcaption><strong>{r.name}</strong>{r.role ? <span>{r.role}</span> : null}{r.source ? <span>{r.source}</span> : null}</figcaption>
              </figure>
            ))}
          </div>
          <div className="rv-dots" aria-hidden>{REVIEWS.map((_, k) => <span key={k} className={k === i ? 'on' : ''} />)}</div>
        </Reveal>
        )}
      </div>
    </section>
  )
}
