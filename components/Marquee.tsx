const WORDS = ['Shopify', 'WordPress', 'Next.js', 'Wix', 'Figma to Code', 'Liquid', 'Elementor', 'React']

function Row({ reverse = false }: { reverse?: boolean }) {
  const set = (
    <div className="marquee-set">
      {WORDS.map((w, i) => (
        <span key={w + i} className={i % 2 ? 'outline' : ''}>
          {w}
          <b aria-hidden>✺</b>
        </span>
      ))}
    </div>
  )
  return (
    <div className={`marquee-row ${reverse ? 'rev' : ''}`}>
      <div className="marquee-track">
        {set}
        <div aria-hidden>{set}</div>
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Technologies I work with">
      <Row />
    </section>
  )
}
