import Link from 'next/link'

export default function StartNow({ children }: { children?: React.ReactNode }) {
  return (
    <div className="sec-cta">
      {children}
      <Link href="/contact" className="btn btn-accent btn-lg" data-cursor="link"><span>Start now</span><span className="arrow">→</span></Link>
    </div>
  )
}
