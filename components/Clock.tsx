'use client'
import { useEffect, useState } from 'react'
import { SITE } from '@/lib/data'

export default function Clock({ className = '' }: { className?: string }) {
  const [t, setT] = useState('')
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: SITE.timezone }).format(new Date()))
    f()
    const id = setInterval(f, 15000)
    return () => clearInterval(id)
  }, [])
  return <span className={className}>{t ? `${t} PKT, Pakistan` : 'Pakistan'}</span>
}
