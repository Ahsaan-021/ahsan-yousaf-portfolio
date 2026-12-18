'use client'
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<'default' | 'link' | 'view'>('default')
  const [label, setLabel] = useState('')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = (e.target as HTMLElement)?.closest?.('[data-cursor], a, button, input, select, textarea') as HTMLElement | null
      const c = t?.getAttribute?.('data-cursor')
      if (c === 'view') {
        setMode('view')
        setLabel(t?.getAttribute('data-cursor-label') || 'View')
      } else if (t) setMode('link')
      else setMode('default')
    }
    window.addEventListener('mousemove', move)
    return () => {
      window.removeEventListener('mousemove', move)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  if (!enabled) return null
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} aria-hidden />
      <motion.div className={`cursor-ring is-${mode}`} style={{ x: sx, y: sy }} aria-hidden>
        <span>{mode === 'view' ? label : ''}</span>
      </motion.div>
    </>
  )
}
