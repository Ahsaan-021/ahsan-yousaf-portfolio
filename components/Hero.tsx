'use client'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { useReady } from './AppShell'
import { scrollToId } from '@/lib/utils'
import Clock from './Clock'

const E = [0.16, 1, 0.3, 1] as const

export default function Hero() {
  const ready = useReady()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 20 })
  const sy = useSpring(my, { stiffness: 80, damping: 20 })
  const px = useTransform(sx, (v) => v * 14)
  const py = useTransform(sy, (v) => v * 8)
  const tx = useTransform(sx, (v) => v * -22)
  const dx = useTransform(sx, (v) => v * 30)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2)
      my.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  const state = ready ? 'show' : 'hide'
  const line = (delay: number) => ({
    hide: { y: '115%' },
    show: { y: 0, transition: { duration: 1.2, delay, ease: E } }
  })
  const fade = (delay: number, y = 24) => ({
    hide: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 1, delay, ease: E } }
  })

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-top">
        <motion.span className="chip" variants={fade(0.9, 12)} initial="hide" animate={state}>
          <i className="live" /> Available for new projects
        </motion.span>
        <motion.span className="hero-time label" variants={fade(1, 12)} initial="hide" animate={state}>
          <Clock />
        </motion.span>
      </div>

      <h1 className="hero-name" aria-label="Ahsan Yousaf">
        <motion.span className="hero-word w1" style={{ x: tx }} aria-hidden>
          <span className="mask"><motion.span variants={line(0.15)} initial="hide" animate={state}>Ahsan</motion.span></span>
        </motion.span>
        <motion.span className="hero-word w2" style={{ x: tx }} aria-hidden>
          <span className="mask"><motion.span variants={line(0.3)} initial="hide" animate={state}>Yousaf</motion.span></span>
        </motion.span>
      </h1>

      <motion.div className="hero-photo" style={{ x: px, y: py }}>
        <motion.div
          className="hero-disc"
          style={{ x: dx }}
          initial={{ scale: 0, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.3, delay: 0.2, ease: E }}
        />
        <motion.img
          src="/me/hero.webp"
          alt="Ahsan Yousaf, website developer"
          width={900}
          height={844}
          fetchPriority="high"
          initial={{ opacity: 0, y: 90, scale: 0.96 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.4, delay: 0.35, ease: E }}
        />
      </motion.div>

      <div className="hero-bottom">
        <motion.div className="hero-intro" variants={fade(0.75)} initial="hide" animate={state}>
          <p className="label">Website Developer</p>
          <p className="hero-lead">
            I build fast, beautiful websites and online stores in <em>Shopify</em>, <em>WordPress</em>, <em>Next.js</em> &amp; <em>Wix</em>.
          </p>
        </motion.div>

        <motion.div className="hero-cta" variants={fade(0.9)} initial="hide" animate={state}>
          <a href="#work" className="btn btn-accent" onClick={(e) => { e.preventDefault(); scrollToId('work') }}>
            View my work <span className="arrow">↘</span>
          </a>
          <a href="#contact" className="btn btn-ghost" onClick={(e) => { e.preventDefault(); scrollToId('contact') }}>
            Get in touch
          </a>
        </motion.div>

        <motion.div className="hero-stats" variants={fade(1.05)} initial="hide" animate={state}>
          <div><strong>5+</strong><span>Years of experience</span></div>
          <div><strong>16+</strong><span>Projects delivered</span></div>
        </motion.div>
      </div>

      <motion.div className="scroll-hint" variants={fade(1.3, 0)} initial="hide" animate={state} aria-hidden>
        <span>Scroll</span>
        <i />
      </motion.div>
    </section>
  )
}
