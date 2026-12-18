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

const url = 'https://ahsan-yousaf-portfolio.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: 'Ahsan Yousaf | Website Developer: Shopify, WordPress, Next.js & Wix',
  description:
    'Ahsan Yousaf is a website developer building fast, beautiful Shopify stores, WordPress and Wix websites and Next.js web apps. 5+ years of experience. View the portfolio and get in touch.',
  keywords: ['Shopify developer', 'Next.js developer', 'WordPress developer', 'Wix developer', 'Figma to Shopify', 'website developer Pakistan', 'freelance web developer'],
  authors: [{ name: 'Ahsan Yousaf' }],
  openGraph: {
    title: 'Ahsan Yousaf | Website Developer',
    description: 'Shopify, WordPress, Next.js and Wix websites that look custom and load fast.',
    url,
    siteName: 'Ahsan Yousaf',
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Ahsan Yousaf, website developer' }]
  },
  twitter: { card: 'summary_large_image', title: 'Ahsan Yousaf | Website Developer', description: 'Shopify, WordPress, Next.js and Wix websites.', images: ['/og.jpg'] }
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
  '@type': 'Person',
  name: 'Ahsan Yousaf',
  jobTitle: 'Website Developer',
  url,
  email: 'mailto:meahsanyousaf@gmail.com',
  telephone: '+92 309 8298812',
  knowsAbout: ['Shopify', 'WordPress', 'Next.js', 'Wix', 'Web development'],
  sameAs: [
    'https://www.linkedin.com/in/ahsan-yousaf-09b42a258',
    'https://www.instagram.com/ahsaan_yousaf22',
    'https://www.facebook.com/ahsaanyousaf22'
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
