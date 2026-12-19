'use client'
import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { TOOLS } from '@/lib/data'
import { BrandIcon } from '@/lib/icons'
import { Reveal, SplitLines } from './Reveal'
import StartNow from './StartNow'

function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: (l) => setV(Math.round(l)) })
    return () => c.stop()
  }, [inView])
  return <span ref={ref}>{v}{suffix}</span>
}

export default function About() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="wrap">
        <SplitLines className="display" lines={['I\u2019m Ahsan,', 'a web developer']} />
        <div className="about-grid">
          <figure className="about-visual">
            <span className="about-disc" aria-hidden />
            <img className="about-photo" src="/me/about-side.webp" alt="Ahsan Yousaf, website developer" loading="lazy" width={700} height={1045} />
          </figure>

          <div className="about-copy">
            <Reveal delay={0.05}>
              <p className="lead">For more than five years I&apos;ve been building online stores and websites, mostly on Shopify, with WordPress, Wix and Next.js alongside it.</p>
              <p className="body">I enjoy turning a design file, or even a rough idea, into something fast, clean and easy to use. Clients come to me for stores that sell, sites that load quickly and layouts that feel truly designed rather than templated.</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="stats">
                <div><strong><Count to={5} suffix="+" /></strong><span>Years of experience</span></div>
                <div><strong><Count to={400} suffix="+" /></strong><span>Projects delivered</span></div>
                <div><strong><Count to={4} /></strong><span>Platforms mastered</span></div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="toolkit">{TOOLS.map((t) => (<li key={t}><BrandIcon name={t} size={18} />{t}</li>))}</ul>
            </Reveal>
          </div>
        </div>
        <StartNow />
      </div>
    </section>
  )
}
