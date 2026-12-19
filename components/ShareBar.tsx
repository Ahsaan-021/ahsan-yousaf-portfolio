'use client'
import { useState } from 'react'
import { BrandIcon } from '@/lib/icons'
import { SITE_URL } from '@/lib/seo'

export default function ShareBar({ title, path }: { title: string; path: string }) {
  const [ok, setOk] = useState(false)
  const url = () => (typeof window !== 'undefined' ? window.location.origin : SITE_URL) + path
  const open = (u: string) => window.open(u, '_blank', 'noopener,noreferrer,width=640,height=560')
  const copy = async () => {
    try { await navigator.clipboard.writeText(url()) } catch {
      const t = document.createElement('textarea'); t.value = url(); document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
    }
    setOk(true); setTimeout(() => setOk(false), 2000)
  }
  const e = encodeURIComponent
  const items: [string, string, () => void][] = [
    ['WhatsApp', 'Share on WhatsApp', () => open(`https://wa.me/?text=${e(title + ' ' + url())}`)],
    ['LinkedIn', 'Share on LinkedIn', () => open(`https://www.linkedin.com/sharing/share-offsite/?url=${e(url())}`)],
    ['Facebook', 'Share on Facebook', () => open(`https://www.facebook.com/sharer/sharer.php?u=${e(url())}`)],
    ['Email', 'Share by email', () => { window.location.href = `mailto:?subject=${e(title)}&body=${e(url())}` }]
  ]
  return (
    <div className="share">
      <button type="button" className="sh-btn sh-copy" onClick={copy}>{ok ? 'Link copied ✓' : 'Copy link'}</button>
      {items.map(([n, label, fn]) => <button key={n} type="button" className="sh-btn sh-ico" aria-label={label} title={label} onClick={fn}><BrandIcon name={n} size={18} /></button>)}
      <span className="sr-only" role="status">{ok ? 'Link copied' : ''}</span>
    </div>
  )
}
