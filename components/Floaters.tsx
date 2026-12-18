'use client'
import { useEffect, useState } from 'react'
import { SITE } from '@/lib/data'
import { BrandIcon } from '@/lib/icons'
import { scrollToId } from '@/lib/utils'

export default function Floaters() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <a className="fab fab-wa" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" data-cursor="link">
        <BrandIcon name="WhatsApp" size={26} mono />
      </a>
      <button className={`fab fab-top ${show ? 'is-on' : ''}`} onClick={() => scrollToId('top')} aria-label="Back to top" data-cursor="link" tabIndex={show ? 0 : -1}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </>
  )
}
