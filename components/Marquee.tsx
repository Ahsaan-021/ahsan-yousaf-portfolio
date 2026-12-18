import { BrandIcon } from '@/lib/icons'
import { TOOLS } from '@/lib/data'

function Set() {
  return (
    <div className="marquee-set">
      {TOOLS.map((w, i) => (
        <span key={w + i} className={i % 2 ? 'outline' : ''}>
          <BrandIcon name={w} size={56} className="marq-ico" />
          {w}
          <b aria-hidden>✺</b>
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Platforms and tools I work with">
      <div className="marquee-row">
        <div className="marquee-track">
          <Set />
          <div aria-hidden><Set /></div>
        </div>
      </div>
    </section>
  )
}
