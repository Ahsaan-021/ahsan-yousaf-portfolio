'use client'
import { motion } from 'framer-motion'
import { PROCESS } from '@/lib/data'
import { SplitLines } from './Reveal'
import SecBar from './SecBar'

export default function Process() {
  return (
    <section className="section process alt" aria-label="How I work">
      <div className="wrap">
        <div className="section-head">
          <SecBar n="04" name="Process" right="How I work" />
          <SplitLines className="display" lines={['How we', 'will work']} />
        </div>
        <div className="steps">
          {PROCESS.map((s, i) => (
            <motion.div
              key={s.n}
              className="step"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
