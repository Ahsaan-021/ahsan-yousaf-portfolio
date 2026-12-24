'use client'
import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { REVIEWS } from '@/lib/reviews'
import { Reveal, SplitLines } from './Reveal'

export default function Reviews() {
  const ref = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const n = REVIEWS.length
  const paused = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const step = () => {
      const c = el.children[0] as HTMLElement | undefined
      return c ? c.offsetWidth + 16 : 0
    }
    const on = () => {
      const w = step()
      if (w) setI(Math.round(el.scrollLeft / w))
    }
    el.addEventListener('scroll', on, { passive: true })

    // drag to scroll with the mouse
    let down = false, sx = 0, sl = 0, moved = false
    const md = (e: MouseEvent) => { down = true; moved = false; sx = e.pageX; sl = el.scrollLeft; el.classList.add('is-drag'); paused.current = true }
    const mm = (e: MouseEvent) => {
      if (!down) return
      const dx = e.pageX - sx
      if (Math.abs(dx) > 4) moved = true
      el.scrollLeft = sl - dx
    }
    const mu = () => {
      if (!down) return
      down = false
      el.classList.remove('is-drag')
      const w = step()
      if (w) el.scrollTo({ left: Math.round(el.scrollLeft / w) * w, behavior: 'smooth' })
      setTimeout(() => { paused.current = false }, 1500)
    }
    el.addEventListener('mousedown', md)
    window.addEventListener('mousemove', mm)
    window.addEventListener('mouseup', mu)
    const click = (e: Event) => { if (moved) { e.preventDefault(); e.stopPropagation() } }
    el.addEventListener('click', click, true)

    // auto-advance every 6 seconds, pause on hover or touch
    const enter = () => { paused.current = true }
    const leave = () => { if (!down) paused.current = false }
    el.addEventListener('mouseenter', enter)
    el.addEventListener('mouseleave', leave)
    el.addEventListener('touchstart', enter, { passive: true })
    el.addEventListener('touchend', () => setTimeout(() => { paused.current = false }, 3000), { passive: true })
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = window.setInterval(() => {
      if (paused.current || reduce || document.hidden) return
      const w = step()
      if (!w) return
      const max = el.scrollWidth - el.clientWidth
      if (el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: w, behavior: 'smooth' })
    }, 6000)
    return () => {
      clearInterval(t)
      el.removeEventListener('scroll', on)
      el.removeEventListener('mousedown', md)
      window.removeEventListener('mousemove', mm)
      window.removeEventListener('mouseup', mu)
      el.removeEventListener('click', click, true)
      el.removeEventListener('mouseenter', enter)
      el.removeEventListener('mouseleave', leave)
    }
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
                <svg className="rv-q" width="34" height="26" viewBox="0 0 34 26" aria-hidden><path d="M0 26V14C0 6 4.5 1.2 12.5 0v5.2C8.6 6.2 6.8 8.6 6.6 12H13v14zm20 0V14C20 6 24.5 1.2 32.5 0v5.2c-3.9 1-5.7 3.4-5.9 6.8H33v14z" fill="currentColor" /></svg>
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  <span className="rv-av" aria-hidden>{r.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                  <span className="rv-who">
                    <strong>{r.name}</strong>
                    <span>{[r.role, r.company].filter(Boolean).join(', ')}</span>
                    {r.location ? <span className="rv-loc">{r.location}</span> : null}
                  </span>
                  {r.rating ? <span className="rv-stars" aria-label={`${r.rating} out of 5`}>{'★'.repeat(r.rating)}</span> : null}
                </figcaption>
                {r.source ? <span className="rv-src">{r.source}</span> : null}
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
