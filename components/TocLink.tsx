'use client'
export default function TocLink({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <a href={`#${id}`} onClick={(e) => {
      const el = document.getElementById(id)
      if (!el) return
      e.preventDefault()
      const l = (window as any).__lenis
      if (l) l.scrollTo(Math.max(0, el.getBoundingClientRect().top + window.scrollY - 90), { duration: 1.2, force: true })
      else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' })
      history.replaceState(null, '', `#${id}`)
    }}>{children}</a>
  )
}
