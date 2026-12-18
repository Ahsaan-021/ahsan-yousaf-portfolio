'use client'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useReady } from './AppShell'
import Clock from './Clock'
import { BrandIcon } from '@/lib/icons'

const E = [0.16, 1, 0.3, 1] as const

const CODE = [
  '{% for product in collection.products %}',
  '  {% render \'product-card\', product: product %}',
  '{% endfor %}',
  'export default function Store({ products }) {',
  '  return <Grid items={products} fast clean />',
  '}',
  'add_action( \'wp_enqueue_scripts\', \'fast_theme\' );',
  'const page = await getStaticProps({ revalidate: 60 })',
  '.hero { display: grid; place-items: center; }',
  '<Section id="work" className="built-to-sell" />',
  'await fetch(`/api/checkout`, { method: "POST" })',
  '<meta name="viewport" content="width=device-width" />',
]

const ICONS = [
  { n: 'Shopify', c: 'i1' },
  { n: 'Next.js', c: 'i2' },
  { n: 'WordPress', c: 'i3' },
  { n: 'Wix', c: 'i4' },
  { n: 'Figma', c: 'i5' },
]

function Word({ text, cls }: { text: string; cls: string }) {
  return (
    <span className={`hx-word ${cls}`} aria-hidden>
      <span className="mask">
        {text.split('').map((c, i) => (
          <motion.span
            key={i}
            data-l
            style={{ display: 'inline-block' }}
            variants={{ hide: { y: '112%' }, show: { y: 0, transition: { duration: 1.1, delay: 0.15 + i * 0.05, ease: E } } }}
          >
            {c}
          </motion.span>
        ))}
      </span>
    </span>
  )
}

export default function Hero() {
  const ready = useReady()
  const root = useRef<HTMLElement>(null)
  const lens = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 70, damping: 18 })
  const sy = useSpring(my, { stiffness: 70, damping: 18 })
  const rotY = useTransform(sx, (v) => v * 5)
  const rotX = useTransform(sy, (v) => v * -3.5)
  const shift = useTransform(sx, (v) => v * 10)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const letters = Array.from(el.querySelectorAll<HTMLElement>('[data-l]'))
    let px = 0, py = 0, active = false, raf = 0, visible = true
    const t0 = performance.now()

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      px = e.clientX; py = e.clientY; active = true
      const r = el.getBoundingClientRect()
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
    }
    const onLeave = () => { active = false; mx.set(0); my.set(0) }
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting }, { threshold: 0 })
    io.observe(el)

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      const r = el.getBoundingClientRect()
      let x: number, y: number
      if (active) { x = px - r.left; y = py - r.top }
      else {
        const s = (t - t0) / 1000
        x = r.width * (0.5 + 0.32 * Math.sin(s * 0.55))
        y = r.height * (0.45 + 0.2 * Math.sin(s * 0.8 + 1))
      }
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      if (lens.current) lens.current.style.transform = `translate(${x}px, ${y}px)`
      if (fine && !calm) {
        for (const l of letters) {
          const b = l.getBoundingClientRect()
          const d = active ? Math.hypot(b.left + b.width / 2 - px, b.top + b.height / 2 - py) : 9999
          const w = 500 + 280 * Math.exp(-Math.pow(d / 230, 2))
          l.style.fontWeight = String(Math.round(w))
        }
      }
    }
    if (!calm) raf = requestAnimationFrame(frame)
    else { el.style.setProperty('--mx', '50%'); el.style.setProperty('--my', '40%') }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const state = ready ? 'show' : 'hide'
  const fade = (delay: number, y = 20) => ({
    hide: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: E } },
  })

  return (
    <section ref={root} className="hx" aria-label="Introduction">
      <div className="hx-code" aria-hidden>
        {Array.from({ length: 26 }).map((_, i) => (
          <span key={i}>{(CODE[i % CODE.length] + '      ').repeat(6)}</span>
        ))}
      </div>
      <div className="hx-lens" ref={lens} aria-hidden />

      <div className="hx-in">
        <motion.p className="hx-top" variants={fade(0.5, 10)} initial="hide" animate={state}>
          <i className="live" /> Available for new projects
          <span className="hx-time"><Clock /></span>
          <span className="hx-hint">Move your cursor · drag the icons</span>
        </motion.p>

        <div className="hx-stage">
          <motion.h1 className="hx-name" aria-label="Ahsan Yousaf" initial="hide" animate={state}>
            <Word text="Ahsan" cls="a" />
            <Word text="Yousaf" cls="b" />
          </motion.h1>

          <motion.div
            className="hx-photo"
            style={{ x: shift, rotateY: rotY, rotateX: rotX, transformPerspective: 900 }}
            variants={fade(0.35, 70)}
            initial="hide"
            animate={state}
          >
            <img src="/me/hero-cut.webp" alt="Ahsan Yousaf, website developer" width={753} height={1284} fetchPriority="high" />
          </motion.div>
        </div>

        {ICONS.map((ic, i) => (
          <motion.div
            key={ic.n}
            className={`hx-ico ${ic.c}`}
            drag
            dragConstraints={root}
            dragElastic={0.2}
            dragMomentum={false}
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 1.3 }}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1 + i * 0.12, type: 'spring', stiffness: 220, damping: 14 }}
            title={ic.n}
          >
            <motion.span
              style={{ display: 'grid' }}
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <BrandIcon name={ic.n} size={44} />
            </motion.span>
          </motion.div>
        ))}

        <motion.div className="hx-copy" variants={fade(0.75)} initial="hide" animate={state}>
          <p className="hx-lead">Website developer. I build fast, clean websites and online stores in Shopify, WordPress, Next.js and Wix.</p>
          <div className="hx-cta">
            <Link href="/work" className="btn btn-accent"><span>View my work</span><span className="arrow">↘</span></Link>
            <Link href="/contact" className="btn btn-ghost"><span>Get in touch</span></Link>
          </div>
        </motion.div>

        <motion.div className="hx-stats" variants={fade(0.9)} initial="hide" animate={state}>
          <div><strong>5+</strong><span>Years of experience</span></div>
          <div><strong>400+</strong><span>Projects delivered</span></div>
        </motion.div>
      </div>
    </section>
  )
}
