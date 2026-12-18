import { siWordpress, siShopify, siWix, siWebflow, siFramer, siFigma, siElementor, siNextdotjs, siWhatsapp, siInstagram, siFacebook, siGmail } from 'simple-icons'

const LINKEDIN =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'

export const BRANDS: Record<string, { path: string; hex: string }> = {
  Shopify: { path: siShopify.path, hex: siShopify.hex },
  WordPress: { path: siWordpress.path, hex: siWordpress.hex },
  'Next.js': { path: siNextdotjs.path, hex: siNextdotjs.hex },
  Wix: { path: siWix.path, hex: siWix.hex },
  Webflow: { path: siWebflow.path, hex: siWebflow.hex },
  Framer: { path: siFramer.path, hex: siFramer.hex },
  Figma: { path: siFigma.path, hex: siFigma.hex },
  Elementor: { path: siElementor.path, hex: siElementor.hex },
  WhatsApp: { path: siWhatsapp.path, hex: siWhatsapp.hex },
  Instagram: { path: siInstagram.path, hex: siInstagram.hex },
  Facebook: { path: siFacebook.path, hex: siFacebook.hex },
  LinkedIn: { path: LINKEDIN, hex: '0A66C2' },
  Email: { path: siGmail.path, hex: siGmail.hex }
}

/** Official brand glyph. Black brands use currentColor; `mono` forces currentColor. */
export function BrandIcon({ name, size = 20, mono = false, className = '' }: { name: string; size?: number; mono?: boolean; className?: string }) {
  const b = BRANDS[name]
  if (!b) return null
  const fill = mono || b.hex === '000000' ? 'currentColor' : `#${b.hex}`
  return (
    <svg className={`brand-ico ${className}`} width={size} height={size} viewBox="0 0 24 24" fill={fill} role="img" aria-label={name} focusable="false">
      <path d={b.path} />
    </svg>
  )
}

/** Brand glyph on a white rounded chip: consistent in light and dark mode. */
export function BrandChip({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <span className="chip-ico" style={{ width: size + 12, height: size + 12 }} aria-hidden>
      <BrandIcon name={name} size={size} className="on-white" />
    </span>
  )
}
