import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter-tight'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/archivo'
import './globals.css'
import AppShell from '@/components/AppShell'
import Footer from '@/components/Footer'
import Floaters from '@/components/Floaters'
import { SITE_URL } from '@/lib/seo'

const url = SITE_URL
const TITLE = 'Ahsan Yousaf: Shopify, WordPress, Next.js & Wix Developer'
const DESC = 'Website developer with 5+ years of experience and 400+ projects. I build fast Shopify stores, WordPress and Wix websites and Next.js web apps. See my work and get in touch.'

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: TITLE, template: '%s | Ahsan Yousaf' },
  description: DESC,
  applicationName: 'Ahsan Yousaf Portfolio',
  category: 'technology',
  keywords: ['Shopify developer', 'Next.js developer', 'WordPress developer', 'Wix developer', 'Figma to Shopify', 'Shopify theme customization', 'e-commerce website developer', 'freelance web developer', 'website developer Pakistan', 'hire Shopify developer'],
  authors: [{ name: 'Ahsan Yousaf', url }],
  creator: 'Ahsan Yousaf',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: {
    title: TITLE,
    description: DESC,
    url,
    siteName: 'Ahsan Yousaf',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Ahsan Yousaf, Shopify, WordPress, Next.js and Wix developer' }]
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/og.jpg'] },
  formatDetection: { telephone: false, email: false, address: false }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F2F0EA' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A09' }
  ]
}

const bootScript = `
(function(){
  try {
    var t = localStorage.getItem('ay-theme');
    if (!t) t = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    if (sessionStorage.getItem('ay-loaded')) document.documentElement.setAttribute('data-skip-loader', '');
  } catch (e) { document.documentElement.setAttribute('data-theme', 'dark'); }
})();
`

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${url}/#person`,
      name: 'Ahsan Yousaf',
      jobTitle: 'Website Developer',
      description: DESC,
      url,
      image: `${url}/og.jpg`,
      email: 'mailto:meahsanyousaf@gmail.com',
      telephone: '+92 309 8298812',
      nationality: 'Pakistani',
      knowsAbout: ['Shopify', 'WordPress', 'Next.js', 'Wix', 'Figma to Shopify', 'E-commerce', 'Web development'],
      sameAs: [
        'https://www.linkedin.com/in/ahsan-yousaf-09b42a258',
        'https://www.instagram.com/ahsaan_yousaf22',
        'https://www.facebook.com/ahsaanyousaf22'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${url}/#website`,
      url,
      name: 'Ahsan Yousaf',
      inLanguage: 'en',
      publisher: { '@id': `${url}/#person` }
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${url}/#service`,
      name: 'Ahsan Yousaf, Web Development Services',
      url,
      image: `${url}/og.jpg`,
      logo: `${url}/logo.png`,
      founder: { '@id': `${url}/#person` },
      areaServed: 'Worldwide',
      email: 'meahsanyousaf@gmail.com',
      telephone: '+92 309 8298812',
      priceRange: '$$',
      serviceType: ['Shopify development', 'WordPress development', 'Next.js web apps', 'Wix website design', 'E-commerce website development'],
      address: { '@type': 'PostalAddress', addressCountry: 'PK' }
    }
  ]
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <AppShell>
          {children}
          <Footer />
          <Floaters />
        </AppShell>
      </body>
    </html>
  )
}
