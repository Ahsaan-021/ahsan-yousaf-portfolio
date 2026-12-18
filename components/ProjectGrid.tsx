'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { FILTERS, PROJECTS, Project } from '@/lib/data'
import { BrandChip, BrandIcon } from '@/lib/icons'
import { lockScroll } from '@/lib/utils'

function Modal({ project, index, onClose, onNext }: { project: Project; index: number; onClose: () => void; onNext: () => void }) {
  const router = useRouter()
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
      <motion.div className="modal-panel" initial={{ y: '8%', opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: '6%', opacity: 0, scale: 0.98 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
        <div className="modal-shot-wrap">
          <div className="browser-bar"><i /><i /><i /><span>{project.title}</span></div>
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
          <span className="pill pill-brand"><BrandIcon name={project.platform} size={14} />{project.platform}</span>
          <h3 className="modal-title">{project.title}</h3>
          <p className="modal-kind">{project.kind}</p>
          <p className="modal-desc">{project.description}</p>
          <p className="label">Highlights</p>
          <ul className="modal-points">{project.highlights.map((h) => (<li key={h}>{h}</li>))}</ul>
          <p className="label">Built with</p>
          <div className="tags">{project.tags.map((t) => (<span key={t} className="pill">{t}</span>))}</div>
          <div className="modal-actions">
            {project.live && (
              <a className="btn btn-accent" href={project.live} target="_blank" rel="noopener noreferrer" data-cursor="link">
                <span>Visit live site</span><span className="arrow">↗</span>
              </a>
            )}
            <button className={`btn ${project.live ? 'btn-ghost' : 'btn-accent'}`} onClick={onNext} data-cursor="link"><span>Next project</span><span className="arrow">→</span></button>
            <button className="btn btn-ghost" onClick={() => { onClose(); setTimeout(() => router.push('/contact'), 300) }} data-cursor="link"><span>Start a project</span></button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function ProjectGrid({ limit, showAllLink = false }: { limit?: number; showAllLink?: boolean }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [active, setActive] = useState<string | null>(null)

  const filtered = useMemo(() => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.platform === filter)), [filter])
  const list = limit ? filtered.slice(0, limit) : filtered
  const count = (f: string) => (f === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.platform === f).length)
  const activeIndex = active ? PROJECTS.findIndex((p) => p.slug === active) : -1
  const activeProject = activeIndex >= 0 ? PROJECTS[activeIndex] : null

  return (
    <>
      <div className="filters-wrap">
        <div className="filters" role="tablist" aria-label="Filter projects by platform">
          {FILTERS.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} className={`filter ${filter === f ? 'is-active' : ''}`} onClick={() => setFilter(f)} data-cursor="link">
              {filter === f && <motion.span layoutId={`filter-pill-${limit ? 'home' : 'all'}`} className="filter-pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
              {f !== 'All' && <span className="filter-ico"><BrandChip name={f} size={14} /></span>}
              <span className="filter-text">{f}</span>
              <sup>{count(f)}</sup>
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.article
              layout
              key={p.slug}
              className="card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <button className="card-btn" onClick={() => setActive(p.slug)} data-cursor="view" aria-label={`Open ${p.title} project details`}>
                <span className="shot" style={{ ['--tint' as any]: p.tint }}>
                  <span className="frame">
                    <span className="frame-bar"><i /><i /><i /></span>
                    <span className="frame-view"><img src={`/work/${p.slug}.webp`} alt={`${p.title} website preview`} loading="lazy" decoding="async" /></span>
                  </span>
                  <span className="shot-badge"><BrandIcon name={p.platform} size={14} />{p.platform}</span>
                </span>
                <span className="card-meta">
                  <span className="idx">{String(PROJECTS.indexOf(p) + 1).padStart(2, '0')}</span>
                  <span className="card-title">{p.title}</span>
                  <span className="card-arrow" aria-hidden>↗</span>
                </span>
                <span className="card-kind">{p.kind}</span>
              </button>
              {p.live && (
                <a className="card-live" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.title} live site`} data-cursor="link">
                  Live <span aria-hidden>↗</span>
                </a>
              )}
            </motion.article>
          ))}
        </AnimatePresence>

        {list.length === 0 && (
          <motion.div layout className="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="empty-ico"><BrandChip name={filter} size={30} /></span>
            <p className="label">{filter} projects</p>
            <h3>New {filter} case studies are on the way.</h3>
            <p>I work with {filter} too. Tell me about your idea and I&apos;ll share relevant examples.</p>
            <Link href="/contact" className="btn btn-accent" data-cursor="link"><span>Ask about {filter}</span><span className="arrow">→</span></Link>
          </motion.div>
        )}
      </motion.div>

      {showAllLink && (
        <div className="all-link">
          <Link href="/work" className="btn btn-ghost" data-cursor="link"><span>View all {PROJECTS.length} projects</span><span className="arrow">→</span></Link>
        </div>
      )}

      <AnimatePresence>
        {activeProject && (
          <Modal key={activeProject.slug} project={activeProject} index={activeIndex} onClose={() => setActive(null)} onNext={() => setActive(PROJECTS[(activeIndex + 1) % PROJECTS.length].slug)} />
        )}
      </AnimatePresence>
    </>
  )
}
