'use client'
import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { TOOLS } from '@/lib/data'
import { BrandIcon } from '@/lib/icons'
import { Reveal, SplitLines } from './Reveal'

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
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 50])
  const rot = useTransform(scrollYProgress, [0, 1], [0, 160])

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="wrap about-grid">
        <div className="about-visual">
          <motion.div className="about-disc" style={{ y: y2 }} />
          <motion.img style={{ y: y1 }} className="about-photo" src="/me/about.webp" alt="Ahsan Yousaf with arms crossed" loading="lazy" width={760} height={1477} />
          <motion.div className="badge" style={{ rotate: rot }} aria-hidden>
            <svg viewBox="0 0 200 200" width="140" height="140">
              <defs><path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <text fontSize="15" fill="currentColor"><textPath href="#ring" textLength="486" lengthAdjust="spacing">AVAILABLE FOR WORK · AVAILABLE FOR WORK · </textPath></text>
            </svg>
            <span>↗</span>
          </motion.div>
        </div>

        <div className="about-copy">
          <p className="label"><span className="dot" /> About</p>
          <SplitLines className="display" lines={['Design-minded', <>developer, <em>Pakistan</em></>]} />
          <Reveal delay={0.1}>
            <p className="lead">
              I&apos;m Ahsan, a website developer. For more than five years I&apos;ve been building online stores and websites, mostly on Shopify, with WordPress, Wix and Next.js alongside it.
            </p>
            <p className="body">
              I enjoy turning a design file, or even a rough idea, into something fast, clean and easy to use. Clients come to me for stores that sell, sites that load quickly and layouts that feel truly designed rather than templated.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="stats">
              <div><strong><Count to={5} suffix="+" /></strong><span>Years of experience</span></div>
              <div><strong><Count to={400} suffix="+" /></strong><span>Projects delivered</span></div>
              <div><strong><Count to={4} /></strong><span>Platforms mastered</span></div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="label">Toolkit</p>
            <div className="tags">{TOOLS.map((t) => (<span key={t} className="pill pill-brand"><BrandIcon name={t} size={15} />{t}</span>))}</div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
