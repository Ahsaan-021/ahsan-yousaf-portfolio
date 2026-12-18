'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useScroll, motion, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import Header from './Header'
import Preloader from './Preloader'
import Cursor from './Cursor'

const ReadyCtx = createContext(false)
export const useReady = () => useContext(ReadyCtx)

export default function AppShell({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const pathname = usePathname()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    if (document.documentElement.hasAttribute('data-skip-loader')) setReady(true)
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const lenis = new Lenis({ duration: 1.15, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
    ;(window as any).__lenis = lenis
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      ;(window as any).__lenis = null
    }
  }, [])

  useEffect(() => {
    const lenis = (window as any).__lenis
    const hash = window.location.hash.slice(1)
    const t = setTimeout(() => {
      const el = hash ? document.getElementById(hash) : null
      if (el) lenis ? lenis.scrollTo(el, { immediate: true }) : el.scrollIntoView()
      else lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
    }, 60)
    return () => clearTimeout(t)
  }, [pathname])

  return (
    <ReadyCtx.Provider value={ready}>
      <Preloader onStart={() => setReady(true)} />
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
      <Header />
      {children}
      <Cursor />
      <div className="grain" aria-hidden />
    </ReadyCtx.Provider>
  )
}
