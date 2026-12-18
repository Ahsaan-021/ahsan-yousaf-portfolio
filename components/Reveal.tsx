'use client'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'

export function Reveal({ children, delay = 0, y = 40, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SplitLines({ lines, className = '', delay = 0, as: Tag = 'h2' }: { lines: ReactNode[]; className?: string; delay?: number; as?: any }) {
  return (
    <motion.div initial="hide" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
      <Tag className={className}>
        {lines.map((l, i) => (
          <span className="mask" key={i}>
            <motion.span
              style={{ display: 'block' }}
              variants={{ hide: { y: '112%' }, show: { y: 0, transition: { duration: 1, delay: delay + i * 0.1, ease: [0.16, 1, 0.3, 1] } } }}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  )
}
