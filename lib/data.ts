export type Platform = 'Shopify' | 'WordPress' | 'Next.js' | 'Wix' | 'Webflow' | 'Framer'

export type Project = {
  slug: string
  title: string
  platform: Platform
  kind: string
  description: string
  highlights: string[]
  tags: string[]
  live?: string
  tint?: string
}

export const SITE = {
  name: 'Ahsan Yousaf',
  email: 'meahsanyousaf@gmail.com',
  phone: '+92 309 8298812',
  whatsapp: 'https://wa.me/923098298812',
  linkedin: 'https://www.linkedin.com/in/ahsan-yousaf-09b42a258',
  instagram: 'https://www.instagram.com/ahsaan_yousaf22',
  facebook: 'https://www.facebook.com/ahsaanyousaf22',
  timezone: 'Asia/Karachi'
}

export const FILTERS: (Platform | 'All')[] = ['All', 'Shopify', 'WordPress', 'Wix', 'Next.js']

const RAW: Project[] = [
  {
    slug: 'shorthandhub',
    tint: '#bdb8ee',
    title: 'ShorthandHub',
    platform: 'Next.js',
    kind: 'Learning platform',
    description:
      'A complete online course platform for learning Pitman and Gregg shorthand, with structured lessons, a dictionary, practice mode and a blog.',
    highlights: ['Lesson library from beginner to advanced', 'Dictionary and practice sections', 'Light and dark theme, fully responsive'],
    tags: ['Next.js', 'React', 'Responsive UI']
  },
  {
    slug: 'jannat-mahad',
    tint: '#c59f78',
    title: 'Jannat Mahad',
    platform: 'Shopify',
    kind: 'Skincare & accessories store',
    description:
      'A warm, premium storefront for a Pakistani skincare and jewellery brand, with best sellers, a before/after slider and customer stories.',
    highlights: ['Before and after comparison slider', 'Best-seller and collection sections', 'Customer review carousel'],
    tags: ['Shopify', 'Custom sections', 'Conversion design']
  },
  {
    slug: 'removeanything',
    tint: '#181a1f',
    title: 'RemoveAnything',
    platform: 'Next.js',
    kind: 'AI web tool',
    description:
      'A free background remover that runs in the browser: upload an image and get a transparent PNG in seconds, with no signup.',
    highlights: ['Private, in-browser processing', 'JPG, PNG and WEBP up to 20MB', 'Dark and light themes'],
    tags: ['Next.js', 'AI tool', 'Dashboard']
  },
  {
    slug: 'tech-gadgets',
    tint: '#aeb6c8',
    title: 'The Tech Gadgets',
    platform: 'Shopify',
    kind: 'Refurbished electronics store',
    description:
      'A UK refurbished phones and tech store built around trust: warranty details, battery grading, brand browsing and buying guides.',
    highlights: ['Brand and category browsing', 'Grading and warranty explainers', 'FAQ and buying guides'],
    tags: ['Shopify', 'Mega navigation', 'Trust-building UX']
  },
  {
    slug: 'farhad-khan',
    tint: '#223328',
    title: 'Farhad Khan',
    platform: 'Next.js',
    kind: 'Athlete portfolio',
    description:
      'A bold, SEO-focused portfolio for a Pakistani fast bowler with career stats, leagues, a photo gallery and contact details.',
    highlights: ['Animated stats and ticker', 'Photo gallery with full-size view', 'Built for search visibility'],
    tags: ['Next.js', 'Portfolio', 'SEO']
  },
  {
    slug: 'fox-wedge',
    tint: '#7e6f69',
    title: 'Fox & Wedge Vintage',
    platform: 'Shopify',
    kind: 'Vintage furniture store',
    description:
      'An elegant store for restored mid-century furniture and designer lighting, with editorial collections and brand storytelling.',
    highlights: ['Collection carousels', 'Sold-out archive of past pieces', 'Customer review strip'],
    tags: ['Shopify', 'Editorial layout', 'Collections']
  },
  {
    slug: 'stay-connected',
    tint: '#efbcc4',
    title: 'Stay Connected',
    platform: 'Next.js',
    kind: 'Product landing site',
    description:
      'The marketing website for a private app for couples: shared availability, check-ins, memories, live location and encrypted chat.',
    highlights: ['Feature sections with app mockups', 'Clean, conversion-focused layout', 'Fully responsive'],
    tags: ['Next.js', 'Landing page', 'App marketing']
  },
  {
    slug: 'hydrasphere',
    tint: '#665e55',
    title: 'HydraSphere+',
    platform: 'Shopify',
    kind: 'Luxury skincare store',
    description:
      'A minimal, luxury skincare store with concern-based browsing, product highlights, a before/after slider and FAQs.',
    highlights: ['Shop by skin concern', 'Before and after slider', 'Product spotlight section'],
    tags: ['Shopify', 'Luxury UI', 'Custom sections']
  },
  {
    slug: 'devil-race',
    tint: '#262526',
    title: 'Devil Race',
    platform: 'Shopify',
    kind: 'Single-product store',
    description:
      'A French-language, high-converting product page for a motorcycle leg bag, told as a long-form story with reviews, FAQ and offers.',
    highlights: ['Single-product, conversion-first layout', 'Reviews and FAQ sections', 'Dark, high-contrast styling'],
    tags: ['Shopify', 'Landing page', 'Multilingual']
  },
  {
    slug: 'ruhzehra',
    tint: '#d7cab6',
    title: 'RuhZehra',
    platform: 'Shopify',
    kind: 'Fashion & jewellery store',
    description:
      'A Pakistani fashion and jewellery store with a seasonal hero banner, collections, a best-seller spotlight and customer reviews.',
    highlights: ['Seasonal hero banner', 'Collections and best seller spotlight', 'Customer reviews'],
    tags: ['Shopify', 'Fashion', 'Collections']
  },
  {
    slug: 'manthriv',
    tint: '#605d63',
    title: 'ManThriv',
    platform: 'Shopify',
    kind: 'Supplements store',
    description:
      "A men's wellness supplements store with subscription plans, single-product buying and benefit-led sections.",
    highlights: ['Subscribe and save plans', 'Ingredient showcase', 'Trust badges and testimonials'],
    tags: ['Shopify', 'Subscriptions', 'Product pages']
  },
  {
    slug: 'shokota-powwow',
    tint: '#c49885',
    title: 'Shokota Powwow Supply',
    platform: 'Shopify',
    kind: 'Craft supplies store',
    description:
      'A colourful, category-led store for regalia, beading and sewing supplies with product carousels and rich brand storytelling.',
    highlights: ['Category-led navigation', 'Product carousels by collection', 'Custom brand sections'],
    tags: ['Shopify', 'Catalogue', 'Carousels']
  },
  {
    slug: 'florarys',
    tint: '#a29784',
    title: 'Florarys',
    platform: 'Shopify',
    kind: 'Botanical oils store',
    description:
      'A soft, natural-toned store for small-batch botanical oils and serums, with a featured product section and testimonials.',
    highlights: ['Featured product with variants', 'Benefit-led sections', 'Testimonials and gallery'],
    tags: ['Shopify', 'Beauty', 'Brand story']
  },
  {
    slug: 'rhiasimone',
    tint: '#c8bcb9',
    title: 'RhiaSimone',
    platform: 'Shopify',
    kind: 'Medical scrubs brand',
    description:
      'A brand store for scrubs and apparel made for healthcare workers, with clean product grids and a story-led about section.',
    highlights: ['Clean product grid', 'Story-led about section', 'Feature highlight cards'],
    tags: ['Shopify', 'Apparel', 'Brand site']
  },
  {
    slug: '24peptides',
    tint: '#1e1f1f',
    title: '24Peptides',
    platform: 'WordPress',
    kind: 'Dark catalogue store',
    description:
      'A dark, gold-accented catalogue store with benefit categories, a clear product grid and a language selector.',
    highlights: ['Benefit-based categories', 'Clear product grid', 'Language selector'],
    tags: ['WordPress', 'Dark theme', 'Catalogue']
  },
  {
    slug: 'sentry242',
    tint: '#a9c3e0',
    title: 'Sentry242',
    platform: 'WordPress',
    kind: 'Service & lead-gen website',
    description:
      'A website for a guest-screening and property protection platform, with service pages, partner integrations and a sign-up form.',
    highlights: ['Service sections', 'Partner integrations block', 'Lead capture form'],
    tags: ['WordPress', 'Lead generation', 'Forms']
  }
]

const SEQUENCE: Record<string, string[]> = {
  Shopify: ['tech-gadgets', 'fox-wedge', 'hydrasphere', 'shokota-powwow', 'ruhzehra'],
  WordPress: ['sentry242', '24peptides'],
  'Next.js': ['farhad-khan', 'stay-connected', 'removeanything', 'shorthandhub']
}

// Per-platform order follows SEQUENCE (unlisted projects come after). "All" mixes platforms round-robin.
function orderProjects(list: Project[]): Project[] {
  const groups: Project[][] = ['Shopify', 'WordPress', 'Next.js', 'Wix', 'Webflow', 'Framer'].map((pf) => {
    const seq = SEQUENCE[pf] || []
    const own = list.filter((p) => p.platform === pf)
    const rank = (p: Project) => (seq.includes(p.slug) ? seq.indexOf(p.slug) : seq.length + own.indexOf(p))
    return own.sort((a, b) => rank(a) - rank(b))
  })
  const out: Project[] = []
  const max = Math.max(...groups.map((g) => g.length))
  for (let i = 0; i < max; i++) groups.forEach((g) => g[i] && out.push(g[i]))
  return out
}

export const PROJECTS: Project[] = orderProjects(RAW)

export const SERVICES = [
  {
    group: 'platform',
    icon: 'Shopify',
    title: 'Shopify Development',
    desc: 'Custom storefronts built to convert. From a Figma mockup or a blank page to a fast, polished Shopify store.',
    points: [
      'Custom theme work and Online Store 2.0 sections',
      'Figma and mockup to Shopify',
      'Product, collection and cart experience tuning',
      'Apps, integrations and store migrations',
      'Speed and SEO optimisation'
    ],
    tags: ['Liquid', 'Theme customization', 'Figma to Shopify']
  },
  {
    group: 'platform',
    icon: 'WordPress',
    title: 'WordPress Development',
    desc: 'Flexible WordPress websites that look custom and that you can manage yourself.',
    points: [
      'Custom themes and layouts',
      'Elementor and page-builder websites',
      'Plugin setup and configuration',
      'Speed and on-page SEO',
      'Easy content management'
    ],
    tags: ['WordPress', 'Elementor', 'CMS']
  },
  {
    group: 'platform',
    icon: 'Wix',
    title: 'Wix Websites',
    desc: 'Clean, quick-to-launch business websites on Wix, tailored beyond the template.',
    points: [
      'Tailored layouts and branding',
      'Mobile-first design',
      'Forms, bookings and integrations',
      'SEO basics set up properly'
    ],
    tags: ['Wix', 'Business sites']
  },
  {
    group: 'platform',
    icon: 'CMS',
    title: 'Other CMS Platforms',
    desc: 'Every project is different. I start by understanding your goals, your content and who will manage the site, then work in the CMS that fits, or the dedicated CMS you already use.',
    points: [
      'A short discovery chat about your project first',
      'Webflow, Framer and other CMS platforms on request',
      'Content structure your team can edit with confidence',
      'Migration from an old CMS to a better fit'
    ],
    tags: ['Webflow', 'Framer', 'Dedicated CMS']
  },
  {
    group: 'platform',
    icon: 'Next.js',
    title: 'Next.js Web Apps',
    desc: 'Fast, modern websites and web apps built with Next.js and React, deployed on Vercel.',
    points: [
      'Marketing sites and portfolios',
      'Web tools and dashboards',
      'SEO-friendly rendering',
      'Smooth animations and interactions',
      'Vercel deployment and updates'
    ],
    tags: ['Next.js', 'React', 'Vercel']
  },
  {
    group: 'platform',
    icon: 'Speed',
    title: 'Speed, SEO & Support',
    desc: 'Keeping your website fast, easy to find and running smoothly after launch.',
    points: [
      'Performance and Core Web Vitals fixes',
      'Technical SEO clean-up',
      'Bug fixes and updates',
      'Ongoing support when you need it'
    ],
    tags: ['Performance', 'SEO', 'Maintenance']
  },
  {
    group: 'service',
    icon: 'Design',
    title: 'Website Design From Scratch',
    desc: 'A brand-new website designed around your business, audience and goals, then built on the platform that suits you.',
    points: [
      'Goals, sitemap and page structure',
      'Custom design in Figma or directly in code',
      'Responsive layouts for phone, tablet and desktop',
      'Copy-ready sections and clear calls to action',
      'Built and launched on your chosen platform'
    ],
    tags: ['Design', 'Figma', 'New website']
  },
  {
    group: 'service',
    icon: 'Redesign',
    title: 'Website Redesign',
    desc: 'Give an outdated site a modern look and a clearer structure, without losing the search visibility you already have.',
    points: [
      'Review of what works and what does not',
      'Fresh design, navigation and page layouts',
      'Content and URL mapping to protect SEO',
      'Faster, mobile-friendly rebuild',
      'Safe launch with redirects'
    ],
    tags: ['Redesign', 'Migration', 'SEO safe']
  },
  {
    group: 'service',
    icon: 'CRO',
    title: 'CRO for E-commerce Stores',
    desc: 'Small, tested improvements that turn more of your store visitors into buyers.',
    points: [
      'Product page, cart and checkout review',
      'Clearer offers, trust signals and calls to action',
      'Mobile shopping experience fixes',
      'Page speed improvements that help conversion',
      'A prioritised list of changes to test'
    ],
    tags: ['Conversion', 'Shopify', 'Store audit']
  }
]

export const PROCESS = [
  { n: '01', title: 'Discover', text: 'We talk goals, audience and references so the build starts with a clear direction.' },
  { n: '02', title: 'Design', text: 'I work from your Figma or mockups, or shape the layout with you before any code.' },
  { n: '03', title: 'Build', text: 'Clean, responsive code with the right platform and CMS set up for you to manage.' },
  { n: '04', title: 'Launch', text: 'Testing, deployment and handover, with support available after the site goes live.' }
]

export const TOOLS = ['Shopify', 'WordPress', 'Next.js', 'Wix', 'Webflow', 'Framer', 'Figma', 'Elementor']

export const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
]
