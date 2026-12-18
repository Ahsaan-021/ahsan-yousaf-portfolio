'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { scrollToId } from '@/lib/utils'
import { ReactNode, MouseEvent } from 'react'

/** Link that smooth-scrolls on the same page and navigates (then lands on the section) across pages. */
export default function NavLink({ href, children, className, onNavigate, ...rest }: { href: string; children: ReactNode; className?: string; onNavigate?: () => void; [k: string]: any }) {
  const pathname = usePathname()
  const router = useRouter()
  const click = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    e.preventDefault()
    onNavigate?.()
    const [path, hash] = href.split('#')
    const target = path || '/'
    if (pathname === target) scrollToId(hash || 'top')
    else router.push(href)
  }
  return (
    <Link href={href} className={className} onClick={click} {...rest}>
      {children}
    </Link>
  )
}
