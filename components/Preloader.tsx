'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Preloader({ onStart }: { onStart: () => void }) {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const skip = document.documentElement.hasAttribute('data-skip-loader')
    if (skip) {
      setGone(true)
      return
    }
    document.documentElement.classList.add('no-scroll')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const total = reduce ? 400 : 1700
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setTimeout(() => {
          setDone(true)
          onStart()
          try { sessionStorage.setItem('ay-loaded', '1') } catch (e) {}
          document.documentElement.classList.remove('no-scroll')
        }, 250)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (gone) return null
  return (
    <motion.div
      className="preloader"
      initial={false}
      animate={done ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => done && setGone(true)}
      aria-hidden={done}
    >
      <div className="pre-top">
        <span>Portfolio</span>
        <span>2026</span>
      </div>
      <div className="pre-name">
        <span className="pre-line">
          <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}>
            Ahsan
          </motion.span>
        </span>
        <span className="pre-line">
          <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}>
            Yousaf<i>.</i>
          </motion.span>
        </span>
      </div>
      <div className="pre-bottom">
        <span>Website Developer</span>
        <span className="pre-count">{String(count).padStart(3, '0')}</span>
      </div>
      <div className="pre-bar"><span style={{ transform: `scaleX(${count / 100})` }} /></div>
    </motion.div>
  )
}
