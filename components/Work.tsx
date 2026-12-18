'use client'
import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FILTERS, PROJECTS, Project } from '@/lib/data'
import { Reveal, SplitLines } from './Reveal'
import { lockScroll, scrollToId } from '@/lib/utils'

function Modal({ project, index, onClose, onNext }: { project: Project; index: number; onClose: () => void; onNext: () => void }) {
  useEffect(() => {
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [])

  return (
    <motion.div className="modal" role="dialog" aria-modal="true" aria-label={`${project.title} project details`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <div className="modal-backdrop" onClick={onClose} />
      <motion.div
        className="modal-panel"
        initial={{ y: '8%', opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: '6%', opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="modal-shot-wrap">
          <div className="browser-bar">
            <i /><i /><i />
            <span>{project.title}</span>
          </div>
          <div className="modal-shot" data-lenis-prevent>
            <img src={`/work/${project.slug}.webp`} alt={`${project.title} full website screenshot`} />
          </div>
        </div>
        <div className="modal-info" data-lenis-prevent>
          <div className="modal-top">
            <span className="label">{String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span>
            <button className="icon-btn" onClick={onClose} aria-label="Close project" data-cursor="link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
          </div>
          <span className="pill pill-accent">{project.platform}</span>
          <h3 className="modal-title">{project.title}</h3>
          <p className="modal-kind">{project.kind}</p>
          <p className="modal-desc">{project.description}</p>
          <p className="label">Highlights</p>
          <ul className="modal-points">
            {project.highlights.map((h) => (<li key={h}>{h}</li>))}
          </ul>
          <p className="label">Built with</p>
          <div className="tags">
            {project.tags.map((t) => (<span key={t} className="pill">{t}</span>))}
          </div>
          <div className="modal-actions">
            <button className="btn btn-accent" onClick={onNext} data-cursor="link">Next project <span className="arrow">→</span></button>
            <button className="btn btn-ghost" onClick={() => { onClose(); setTimeout(() => scrollToId('contact'), 500) }} data-cursor="link">Start a project</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [active, setActive] = useState<number | null>(null)

  const list = useMemo(() => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.platform === filter)), [filter])
  const count = (f: string) => (f === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.platform === f).length)
  const activeProject = active !== null ? PROJECTS[active] : null

  return (
    <section id="work" className="section work">
      <div className="wrap">
        <div className="section-head">
          <p className="label"><span className="dot" /> Selected work</p>
          <SplitLines className="display" lines={['Websites & stores', <>I&apos;ve <em>built</em> <sup className="sup">({PROJECTS.length})</sup></>]} />
        </div>

        <Reveal>
          <div className="filters" role="tablist" aria-label="Filter projects by platform">
            {FILTERS.map((f) => (
              <button key={f} role="tab" aria-selected={filter === f} className={`filter ${filter === f ? 'is-active' : ''}`} onClick={() => setFilter(f)} data-cursor="link">
                {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className="filter-text">{f}</span>
                <sup>{count(f)}</sup>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                layout
                key={p.slug}
                className="card"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.8, delay: (i % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <button className="card-btn" onClick={() => setActive(PROJECTS.indexOf(p))} data-cursor="view" data-cursor-label="View" aria-label={`Open ${p.title} project details`}>
                  <span className="shot">
                    <img src={`/work/${p.slug}.webp`} alt={`${p.title} website preview`} loading="lazy" decoding="async" />
                    <span className="shot-badge">{p.platform}</span>
                  </span>
                  <span className="card-meta">
                    <span className="idx">{String(PROJECTS.indexOf(p) + 1).padStart(2, '0')}</span>
                    <span className="card-title">{p.title}</span>
                    <span className="card-arrow" aria-hidden>↗</span>
                  </span>
                  <span className="card-kind">{p.kind}</span>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>

          {list.length === 0 && (
            <motion.div layout className="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="label">{filter} projects</p>
              <h3>New {filter} case studies are on the way.</h3>
              <p>I work with {filter} too. Tell me about your idea and I&apos;ll show you relevant examples.</p>
              <button className="btn btn-accent" onClick={() => scrollToId('contact')} data-cursor="link">Ask about {filter}</button>
            </motion.div>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <Modal
            key={activeProject.slug}
            project={activeProject}
            index={active as number}
            onClose={() => setActive(null)}
            onNext={() => setActive(((active as number) + 1) % PROJECTS.length)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
