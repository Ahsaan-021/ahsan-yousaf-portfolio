export function scrollToId(id: string) {
  if (typeof window === 'undefined') return
  const el = id === 'top' ? document.body : document.getElementById(id)
  if (!el) return
  const lenis = (window as any).__lenis
  if (lenis) lenis.scrollTo(id === 'top' ? 0 : el, { duration: 1.5, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function lockScroll(lock: boolean) {
  const lenis = (window as any).__lenis
  if (lock) {
    lenis?.stop()
    document.documentElement.classList.add('no-scroll')
  } else {
    lenis?.start()
    document.documentElement.classList.remove('no-scroll')
  }
}
