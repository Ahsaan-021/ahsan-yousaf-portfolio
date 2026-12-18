'use client'
import { motion } from 'framer-motion'
import { useReady } from './AppShell'
import Link from 'next/link'
import Clock from './Clock'

const E = [0.16, 1, 0.3, 1] as const

export default function Hero() {
  const ready = useReady()
  const state = ready ? 'show' : 'hide'
  const line = (delay: number) => ({
    hide: { y: '115%' },
    show: { y: 0, transition: { duration: 1.1, delay, ease: E } }
  })
  const fade = (delay: number, y = 20) => ({
    hide: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: E } }
  })

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.p className="hero-status" variants={fade(0.5, 10)} initial="hide" animate={state}>
            <i className="live" /> Available for new projects <span className="hero-time"><Clock /></span>
          </motion.p>

          <h1 className="hero-name" aria-label="Ahsan Yousaf">
            <span className="mask" aria-hidden><motion.span style={{ display: 'block' }} variants={line(0.1)} initial="hide" animate={state}>Ahsan</motion.span></span>
            <span className="mask" aria-hidden><motion.span style={{ display: 'block' }} variants={line(0.22)} initial="hide" animate={state}>Yousaf</motion.span></span>
          </h1>

          <motion.p className="hero-lead" variants={fade(0.55)} initial="hide" animate={state}>
            Website developer. I build fast, clean websites and online stores in Shopify, WordPress, Next.js and Wix.
          </motion.p>

          <motion.div className="hero-cta" variants={fade(0.7)} initial="hide" animate={state}>
            <Link href="/work" className="btn btn-accent"><span>View my work</span><span className="arrow">↘</span></Link>
            <Link href="/contact" className="btn btn-ghost"><span>Get in touch</span></Link>
          </motion.div>

          <motion.div className="hero-stats" variants={fade(0.85)} initial="hide" animate={state}>
            <div><strong>5+</strong><span>Years of experience</span></div>
            <div><strong>400+</strong><span>Projects delivered</span></div>
          </motion.div>
        </div>

        <motion.figure className="hero-photo" variants={fade(0.35, 40)} initial="hide" animate={state}>
          <img src="/me/portrait.jpg" alt="Ahsan Yousaf, website developer" width={880} height={1100} fetchPriority="high" />
          <figcaption><span>Ahsan Yousaf</span><span>Website developer</span></figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
