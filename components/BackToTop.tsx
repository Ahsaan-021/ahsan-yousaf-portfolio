'use client'
import { scrollToId } from '@/lib/utils'

export default function BackToTop() {
  return (
    <button className="to-top" onClick={() => scrollToId('top')} aria-label="Back to top" data-cursor="link">
      <span>↑</span>
    </button>
  )
}
