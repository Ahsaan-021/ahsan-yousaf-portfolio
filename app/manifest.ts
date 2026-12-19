import type { MetadataRoute } from 'next'
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ahsan Yousaf, Website Developer',
    short_name: 'Ahsan Yousaf',
    description: 'Shopify, WordPress, Next.js and Wix websites.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A09',
    theme_color: '#0A0A09',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' }]
  }
}
