export type Block =
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'tip'; text: string }
  | { t: 'fig'; kind: 'steps' | 'compare'; title: string; items: string[]; items2?: string[]; label1?: string; label2?: string }

export type Post = {
  slug: string
  title: string
  excerpt: string
  category: Category
  date: string
  updated?: string
  keywords: string[]
  coverText?: string
  body: Block[]
}

export const CATEGORIES = ['Shopify', 'WordPress', 'Wix', 'Next.js', 'Web Design', 'CRO', 'SEO & Speed', 'AI Tools'] as const
export type Category = (typeof CATEGORIES)[number]

export const catSlug = (c: string) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const catFromSlug = (s: string) => CATEGORIES.find((c) => catSlug(c) === s)
export const headingId = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const CAT_DESC: Record<Category, string> = {
  Shopify: 'Shopify store speed, theme customization, Figma-to-Shopify builds and conversion tips from a developer who has built 400+ websites.',
  WordPress: 'WordPress and Elementor guides: choosing a theme, building fast business sites and avoiding the mistakes that slow them down.',
  Wix: 'Honest advice on Wix for business websites: what it does well, where it limits you and when to choose something else.',
  'Next.js': 'Next.js explained for business owners and developers: when it beats WordPress, how it helps speed and SEO, and what it costs you.',
  'Web Design': 'Web design guides: how a new website is planned and designed from scratch, and how to redesign an old one without losing traffic.',
  CRO: 'Conversion rate optimization for online stores: practical changes to product pages, carts and checkout that help more visitors buy.',
  'AI Tools': 'Plain-English looks at new AI models and what they mean for web developers and business owners, with sources and honest limits.',
  'SEO & Speed': 'Practical on-page SEO and website speed checklists that small businesses can apply before spending money on ads.'
}

export const readingMinutes = (p: Post) => {
  const words = p.body.map((b) => ('text' in b ? b.text : 'items' in b ? b.items.join(' ') : '')).join(' ').split(/\s+/).length
  return Math.max(3, Math.round(words / 200))
}

export const fmtDate = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export const POSTS: Post[] = [
  {
    slug: 'speed-up-shopify-store',
    title: 'How to Speed Up a Shopify Store: 10 Fixes That Actually Matter',
    excerpt: 'A slow Shopify store loses customers before they see a single product. These are the ten fixes I check first on every store I speed up.',
    category: 'Shopify',
    date: '2026-12-19',
    keywords: ['speed up Shopify store', 'Shopify speed optimization', 'Shopify page speed', 'Shopify developer'],
    body: [
      { t: 'p', text: 'Shoppers decide within seconds whether a store feels trustworthy. When the first screen takes too long, many of them leave without scrolling. Speed is also a ranking and ad-quality factor, so a slow store costs you twice: fewer visitors and fewer sales from the visitors you pay for.' },
      { t: 'p', text: 'After building and fixing hundreds of stores, I have learned that most slow Shopify sites suffer from the same handful of problems. Here is my checklist, in the order I work through it.' },
      { t: 'fig', kind: 'steps', title: 'My speed-fix order', items: ['Measure', 'Remove unused apps', 'Fix images', 'Defer scripts', 'Test on a phone'] },
      { t: 'h2', text: '1. Measure before you touch anything' },
      { t: 'p', text: 'Run your home page, a collection page and a product page through Google PageSpeed Insights, and note the mobile scores. Mobile is what most customers use, and it is the harder test. Write the numbers down so you can prove each change helped.' },
      { t: 'h2', text: '2. Remove apps you do not use' },
      { t: 'p', text: 'Every app can add scripts and styles to every page. Uninstalling an app does not always remove its leftover code from the theme, so check theme files for old snippets as well. Keep only the apps that earn their place.' },
      { t: 'h2', text: '3. Compress and resize images' },
      { t: 'p', text: 'Oversized images are the most common cause of slow stores. Upload images close to the size they are displayed, use modern formats, and avoid putting a 4000px photo in a 400px slot. Shopify serves resized versions through its image filters, so use them in the theme code.' },
      { t: 'h2', text: '4. Lazy-load what is below the fold' },
      { t: 'p', text: 'Images further down the page should load only when the visitor scrolls near them. Never lazy-load the main banner or the first product image, because that makes the page feel slower, not faster.' },
      { t: 'h2', text: '5. Keep the hero light' },
      { t: 'p', text: 'Autoplay videos, large sliders and heavy animations on the first screen are expensive. One strong image or a short, compressed video with a clear button usually converts better than a carousel nobody waits for.' },
      { t: 'h2', text: '6. Limit fonts' },
      { t: 'p', text: 'Each extra font family and weight is another file to download. Two families at most, only the weights you use, and let the text show immediately while the font loads.' },
      { t: 'h2', text: '7. Defer third-party scripts' },
      { t: 'p', text: 'Chat widgets, pop-ups, review badges and tracking pixels all compete for the browser at load time. Load the ones that are not needed immediately after the page is interactive, and remove any pixel you no longer use.' },
      { t: 'h2', text: '8. Choose a lean, up-to-date theme' },
      { t: 'p', text: 'A modern Online Store 2.0 theme is built for sections and speed. Heavily bloated themes with dozens of unused features slow every page. A clean custom or well-trimmed theme gives you more speed and an easier time making changes.' },
      { t: 'h2', text: '9. Tidy Liquid and collection pages' },
      { t: 'p', text: 'Loops that show too many products, or that run heavy logic on every card, add up. Paginate collections sensibly and keep product cards simple.' },
      { t: 'h2', text: '10. Test again on a real phone' },
      { t: 'p', text: 'Re-run the same pages, then open the store on a real phone over mobile data. Tools show the numbers, but your own thumb tells you if the experience feels quick.' },
      { t: 'tip', text: 'If your store feels slow and you are not sure where to start, tell me the store link and I will tell you the three changes that would help the most.' },
      { t: 'h2', text: 'Final thought' },
      { t: 'p', text: 'Speed work is not a one-time job. Each new app, campaign banner or tracking script can undo your gains, so recheck every time you change the store. A fast store builds trust, keeps visitors browsing and makes every marketing dollar work harder.' }
    ]
  },
  {
    slug: 'figma-to-shopify-process',
    title: 'Figma to Shopify: How a Design Becomes a Pixel-Perfect Theme',
    excerpt: 'Turning a Figma design into a real Shopify theme is more than copying layouts. Here is the process I follow, and what to prepare before you hire a developer.',
    category: 'Shopify',
    date: '2026-12-19',
    keywords: ['Figma to Shopify', 'Figma to Shopify theme', 'Shopify theme development', 'Shopify developer'],
    body: [
      { t: 'p', text: 'A beautiful design in Figma is only the start. To make it work as a live Shopify store, the layout has to become a theme your team can edit without breaking anything. This is how I turn a design into a pixel-perfect, editable store.' },
      { t: 'fig', kind: 'steps', title: 'Design to live store', items: ['Review file', 'Plan sections', 'Build theme', 'Responsive QA', 'Launch'] },
      { t: 'h2', text: 'Step 1: Review the design file' },
      { t: 'p', text: 'Before writing code I go through every page and state in the file. I look for missing mobile layouts, unclear hover states, inconsistent spacing and anything that cannot be built the way it is drawn. Raising these early saves days of rework later.' },
      { t: 'h2', text: 'Step 2: Decide what is editable' },
      { t: 'p', text: 'A good theme lets the store owner change content without a developer. I map each part of the design to a section with settings: headings, images, buttons, colours and the order of blocks. Fixed layouts are fine for things that rarely change, such as the header structure.' },
      { t: 'h2', text: 'Step 3: Set up the foundation' },
      { t: 'p', text: 'Colours, fonts, spacing and button styles from the design become shared variables. That keeps every page consistent and lets you restyle the store later by changing a few values.' },
      { t: 'h2', text: 'Step 4: Build section by section' },
      { t: 'p', text: 'I build the header, footer and each reusable section first, then assemble pages from them. Product pages get the most attention: gallery, variants, add to cart, delivery information and cross-sells are where sales are won.' },
      { t: 'h2', text: 'Step 5: Make it responsive' },
      { t: 'p', text: 'Most designs ship with desktop and one mobile view. Real devices sit in between, so I test many widths, from small phones to large screens, and fix anything that stretches, wraps or overflows.' },
      { t: 'h2', text: 'Step 6: Performance and accessibility' },
      { t: 'p', text: 'Images are sized properly, scripts are kept lean and interactive elements work with a keyboard. These details affect both customer experience and search visibility.' },
      { t: 'h2', text: 'Step 7: Test the buying journey' },
      { t: 'p', text: 'I walk through the full path: land on the home page, find a product, choose a variant, add to cart, check out. I also check empty states such as an empty cart, a sold-out product and a search with no results.' },
      { t: 'h2', text: 'What to prepare before hiring a developer' },
      { t: 'ul', items: ['Final, organised Figma file with desktop and mobile layouts', 'A list of pages and any special features such as filters, bundles or subscriptions', 'Brand assets: logo, fonts and image files', 'Product data, or a sample of how products should be organised', 'Examples of stores whose behaviour you like'] },
      { t: 'tip', text: 'Have a Figma design and want it live on Shopify? Send me the file link and I will review it and tell you what is needed.' }
    ]
  },
  {
    slug: 'elementor-vs-custom-wordpress-theme',
    title: 'Elementor or a Custom WordPress Theme? How to Choose',
    excerpt: 'Both can produce a great business website. Here is how to pick between a page builder and a custom theme based on budget, speed and long-term control.',
    category: 'WordPress',
    date: '2026-12-19',
    keywords: ['Elementor vs custom theme', 'WordPress developer', 'Elementor website', 'custom WordPress theme'],
    body: [
      { t: 'p', text: 'This is one of the first questions clients ask me. The honest answer is that neither option is always better. The right choice depends on your budget, your timeline and how you plan to manage the site.' },
      { t: 'fig', kind: 'compare', title: 'Quick comparison', label1: 'Elementor', items: ['Faster to build', 'Easy visual editing', 'Lower cost'], label2: 'Custom theme', items2: ['Leaner code', 'Unique features', 'Long-term control'] },
      { t: 'h2', text: 'Where Elementor shines' },
      { t: 'ul', items: ['Fast to build and easy to adjust visually, which keeps cost and timeline down', 'Non-technical team members can edit pages themselves', 'Large library of widgets and templates, plus plenty of developers who know it', 'Ideal for brochure sites, local businesses and landing pages'] },
      { t: 'h2', text: 'Where Elementor needs care' },
      { t: 'p', text: 'Page builders add extra code to every page. In careless hands that means slower sites, messy layouts that behave differently on different screens and a stack of plugins that conflicts after updates. A well-built Elementor site can still be fast, but it needs disciplined work: lean design, optimised images and few add-ons.' },
      { t: 'h2', text: 'Where a custom theme shines' },
      { t: 'ul', items: ['Leaner code and more control over performance', 'Unique functionality that a builder cannot do cleanly', 'Better for large content sites, complex post types and long-term projects', 'Easier to keep consistent when many people publish content'] },
      { t: 'h2', text: 'Where a custom theme needs care' },
      { t: 'p', text: 'Custom themes cost more up front and take longer. If the client later wants to rearrange page layouts without a developer, a theme built without flexible blocks becomes a bottleneck.' },
      { t: 'h2', text: 'A simple way to decide' },
      { t: 'ol', items: ['Need a good-looking business site quickly and on a sensible budget? Choose Elementor, built carefully.', 'Running a content-heavy or highly custom site that will grow for years? Choose a custom theme.', 'Want the best of both? A lightweight theme with a few flexible, well-built blocks and Elementor only where it adds value.'] },
      { t: 'h2', text: 'What matters more than the tool' },
      { t: 'p', text: 'A clear structure, strong copy, fast hosting, optimised images and a developer who cares about details matter more than the builder underneath. I have used both approaches on client projects and the winner is always the one that fits the goal.' },
      { t: 'tip', text: 'Not sure which fits your project? Tell me what the site needs to do and I will recommend an approach, with no sales pressure.' }
    ]
  },
  {
    slug: 'is-wix-good-for-business-website',
    title: 'Is Wix Good Enough for a Business Website? Honest Pros and Cons',
    excerpt: 'Wix is quick and easy, but it is not right for every business. A developer who builds on Wix explains who should use it and who should not.',
    category: 'Wix',
    date: '2026-12-19',
    keywords: ['Wix website developer', 'is Wix good for business', 'Wix vs WordPress', 'Wix website design'],
    body: [
      { t: 'p', text: 'I build websites on Wix, WordPress, Shopify and Next.js, so I have no reason to push one platform. Here is a fair look at where Wix works well and where it does not.' },
      { t: 'fig', kind: 'compare', title: 'Wix at a glance', label1: 'Good for', items: ['Small service businesses', 'Portfolios', 'Quick launches'], label2: 'Look elsewhere for', items2: ['Large online stores', 'Complex custom features', 'Web apps'] },
      { t: 'h2', text: 'What Wix does well' },
      { t: 'ul', items: ['Fast launch: hosting, security and updates are handled for you', 'Visual editor that business owners can learn quickly', 'Good built-in tools for bookings, simple stores, forms and email', 'Predictable monthly cost with fewer technical surprises'] },
      { t: 'h2', text: 'Where Wix is limited' },
      { t: 'ul', items: ['You cannot take the site to another host as a standard package. If you outgrow Wix, you rebuild.', 'Less flexibility for complex custom features than WordPress or a coded site', 'Page speed needs attention: heavy animations and large images can slow a Wix site down', 'Advanced e-commerce stores are better served by Shopify'] },
      { t: 'h2', text: 'Who should choose Wix' },
      { t: 'p', text: 'Wix is a strong choice for small service businesses, freelancers, restaurants, salons, portfolios and local companies that need a professional site quickly and plan to manage it themselves.' },
      { t: 'h2', text: 'Who should choose something else' },
      { t: 'ul', items: ['Fast-growing online stores: Shopify is built for selling', 'Content-heavy sites, memberships or custom workflows: WordPress or a custom build', 'Web apps and highly custom experiences: Next.js'] },
      { t: 'h2', text: 'Can a Wix site rank on Google?' },
      { t: 'p', text: 'Yes. Wix gives you control over page titles, descriptions, headings, image alt text and URLs. Rankings depend more on useful content, clear structure and a fast site than on the platform itself. A well-built Wix site with strong local content can compete well.' },
      { t: 'h2', text: 'Why hire a developer for Wix?' },
      { t: 'p', text: 'The builder is easy, but design polish, responsive behaviour, speed and SEO settings take experience. A developer turns a template into a site that looks custom and performs well, and sets it up so you can manage it afterwards.' },
      { t: 'tip', text: 'Thinking about Wix for your business? Message me with what you sell and I will tell you honestly whether Wix is the right tool.' }
    ]
  },
  {
    slug: 'nextjs-vs-wordpress',
    title: 'Next.js vs WordPress: Which One Should Your Website Use?',
    excerpt: 'Next.js and WordPress solve different problems. This plain-English guide helps business owners choose without needing to be technical.',
    category: 'Next.js',
    date: '2026-12-19',
    keywords: ['Next.js vs WordPress', 'Next.js developer', 'Next.js website', 'WordPress vs custom website'],
    body: [
      { t: 'p', text: 'WordPress is a content management system with a huge ecosystem. Next.js is a framework that developers use to build custom, fast websites and web apps. Neither is better in every case. Here is how to think about the choice.' },
      { t: 'fig', kind: 'compare', title: 'Which one fits?', label1: 'WordPress', items: ['Content-first sites', 'Easy editing', 'Plugins for common needs'], label2: 'Next.js', items2: ['Custom features', 'Maximum speed control', 'App-like experience'] },
      { t: 'h2', text: 'Choose WordPress when…' },
      { t: 'ul', items: ['You want to publish and edit content easily, such as a blog, news or service pages', 'You need a working site quickly, with plugins for forms, SEO and bookings', 'Your budget is moderate and your needs are standard', 'Several non-technical people will manage the site'] },
      { t: 'h2', text: 'Choose Next.js when…' },
      { t: 'ul', items: ['Speed and a polished, app-like experience are central to the brand', 'You need custom features such as dashboards, logins, calculators or complex interactions', 'You want full control over design and performance without plugin limits', 'The site is a product, not just a brochure'] },
      { t: 'h2', text: 'Speed and SEO' },
      { t: 'p', text: 'Next.js can render pages on the server or ahead of time, so visitors and search engines receive complete pages quickly. That is a real advantage for performance. But a well-built WordPress site on good hosting can also be fast and rank well. The skill of the builder matters as much as the technology.' },
      { t: 'h2', text: 'Editing content' },
      { t: 'p', text: 'This is where WordPress usually wins. Its editor is familiar to many people. With Next.js, content is often managed through a headless CMS or by a developer, which can add cost and setup. For frequent publishing, plan this carefully.' },
      { t: 'h2', text: 'Cost and maintenance' },
      { t: 'p', text: 'WordPress needs regular updates and plugin care. Next.js sites have fewer moving parts for visitors, but custom work costs more up front and changes are made in code. Think about who will maintain the site in two years.' },
      { t: 'h2', text: 'A middle path' },
      { t: 'p', text: 'Some projects use WordPress for content and Next.js for the front end. This gives editors a familiar dashboard and visitors a very fast site. It is more complex, so it only makes sense when both needs are strong.' },
      { t: 'h2', text: 'How I help clients decide' },
      { t: 'p', text: 'I ask three questions: what must the site do, who will update it, and what is the budget and timeline? The answers usually point clearly to one option. I build with both, so my advice follows your goals, not my preference.' },
      { t: 'tip', text: 'Share your project idea and I will suggest the best platform for it, WordPress, Next.js or something else.' }
    ]
  },
  {
    slug: 'on-page-seo-checklist-small-business',
    title: 'On-Page SEO Checklist for a Small Business Website',
    excerpt: 'Before spending money on ads, make sure your website itself is set up to be found. This checklist covers the on-page basics that make the biggest difference.',
    category: 'SEO & Speed',
    date: '2026-12-19',
    keywords: ['on-page SEO checklist', 'small business SEO', 'website SEO', 'technical SEO basics'],
    body: [
      { t: 'p', text: 'Good SEO is not a trick. It is a website that is clear for people and easy for search engines to understand. These are the on-page basics I set up on the sites I build, and you can check them on your own site today.' },
      { t: 'fig', kind: 'steps', title: 'SEO basics in order', items: ['One topic per page', 'Title and headings', 'Useful content', 'Fast on mobile', 'Sitemap'] },
      { t: 'h2', text: '1. One clear topic per page' },
      { t: 'p', text: 'Each page should target one main idea, such as one service in one location. Pages that try to rank for everything usually rank for nothing.' },
      { t: 'h2', text: '2. A unique title and description' },
      { t: 'p', text: 'The title appears in search results and browser tabs. Keep it short, put the most important words first and make it specific. The meta description does not change rankings directly, but a clear one earns more clicks.' },
      { t: 'h2', text: '3. A single H1 and logical headings' },
      { t: 'p', text: 'Use one H1 that says what the page is about, then H2 and H3 headings to organise the content. Headings help readers scan and help search engines understand structure.' },
      { t: 'h2', text: '4. Useful, original content' },
      { t: 'p', text: 'Answer the questions your customers actually ask. Explain what you offer, who it is for, how it works, what it costs or how pricing works, and what to do next. Copied or thin text rarely performs.' },
      { t: 'h2', text: '5. Descriptive image names and alt text' },
      { t: 'p', text: 'Describe what the image shows in plain words. It helps accessibility and gives search engines more context.' },
      { t: 'h2', text: '6. Clean URLs' },
      { t: 'p', text: 'Short, readable addresses such as /services/shopify-development are better than long strings of numbers or symbols.' },
      { t: 'h2', text: '7. Internal links' },
      { t: 'p', text: 'Link related pages to each other with descriptive link text. This spreads authority around your site and helps visitors find more.' },
      { t: 'h2', text: '8. Mobile-friendly and fast' },
      { t: 'p', text: 'Most visits come from phones. Text must be readable, buttons easy to tap and pages quick to load. Test with Google PageSpeed Insights and fix the biggest issues first.' },
      { t: 'h2', text: '9. A sitemap and a robots file' },
      { t: 'p', text: 'A sitemap lists your pages for search engines, and a robots file says what not to crawl. Submit the sitemap in Google Search Console so Google finds new pages sooner.' },
      { t: 'h2', text: '10. Structured data and local details' },
      { t: 'p', text: 'Adding schema markup for your business, services and articles can help search engines show richer results. If you serve a local area, keep your name, address and phone number consistent everywhere.' },
      { t: 'h2', text: '11. Clear contact options' },
      { t: 'p', text: 'Visitors who find you should be able to contact you in seconds. A simple form, an email and a phone or WhatsApp link on every key page makes the traffic you earn actually convert.' },
      { t: 'tip', text: 'Want a quick review of your site against this list? Send me the link and I will point out the top fixes.' }
    ]
  },

  {
    slug: 'gpt-6-3-astra-for-web-development',
    title: 'GPT-6.3 Astra for Web Development: What Is New and How to Use It',
    excerpt: 'OpenAI released GPT-6.3 Astra on December 11, 2026. Here is what it adds for people who build websites, and where human review still matters.',
    category: 'AI Tools',
    coverText: 'GPT-6.3 Astra',
    date: '2026-12-19',
    keywords: ['GPT-6.3 Astra', 'GPT-6.3 for web development', 'AI website builder', 'Codex web design'],
    body: [
      { t: 'p', text: 'OpenAI released GPT-6.3 Astra on December 11, 2026, as its new flagship model in ChatGPT, Codex and the API. It arrived about a month after GPT-6.2 Astra, which many users found hard to work with. This guide focuses on what matters if you build or own a website. Details below come from OpenAI\'s announcement and news coverage, and AI products change quickly, so check the official pages before you decide.' },
      { t: 'h2', text: 'What is new' },
      { t: 'ul', items: ['Better coding and visual design: OpenAI says reviewers preferred its websites over GPT-6.2 Astra\'s in nearly four out of five comparisons across 855 website prompts. That is OpenAI\'s own test, so treat it as a claim, not proof.', 'Native audio and video understanding: it can analyse clips directly instead of relying on a transcript.', 'Persistent mode: in Codex and the Responses API (beta) it can keep working on one request for hours, up to 24 hours, which also means it can use many more tokens.', 'A very large context window of about 1.05 million tokens, with the API model name gpt-6.3-astra.', 'Unchanged API pricing from the previous model, reported at $8 per million input tokens and $40 per million output tokens.'] },
      { t: 'fig', kind: 'compare', title: 'Where it helps and where you still decide', label1: 'Good use', items: ['Turning a sketch into a first layout', 'Drafting sections, copy and components', 'Reviewing code and spotting bugs'], label2: 'Still your call', items2: ['Brand and design taste', 'Speed and accessibility checks', 'Security and final launch'] },
      { t: 'h2', text: 'How it can help on a real website project' },
      { t: 'p', text: 'For Shopify, WordPress, Wix and Next.js projects, a model like this is most useful as a fast assistant: producing a first version of a section, explaining unfamiliar code, writing repetitive markup or suggesting accessibility fixes. A clear brief with real copy and a reference design gives much better results than a one-line prompt.' },
      { t: 'h2', text: 'Limits to keep in mind' },
      { t: 'ul', items: ['Generated pages can look polished while hiding layout bugs on certain screen sizes, so test on real phones and wide desktops.', 'Persistent mode and long runs can use a lot of tokens, so set limits before you start.', 'OpenAI rates the model as critical for cybersecurity risk and applies stricter defaults to risky cyber requests, which can occasionally block legitimate work.', 'Nobody should publish AI-written code without review, especially forms, payments and logins.'] },
      { t: 'h2', text: 'Should a business owner care?' },
      { t: 'p', text: 'Yes, in one way: well-briefed developers can deliver drafts faster. But a website still needs strategy, brand judgement, content that answers customer questions, tested speed and good SEO. Those are the parts that decide whether a site brings in customers.' },
      { t: 'tip', text: 'Want a website built with modern tools but checked by a real developer? Tell me about your project and I will suggest the right platform and plan.' }
    ]
  },
  {
    slug: 'claude-fable-5-2-claude-code-web-developers',
    title: 'Claude Fable 5.2 and Claude Code for Web Developers',
    excerpt: 'Anthropic\'s Claude Fable 5.2 is the default model in Claude Code. Here is what it offers for web projects, what it costs and where caution is needed.',
    category: 'AI Tools',
    coverText: 'Claude Fable 5.2',
    date: '2026-12-19',
    keywords: ['Claude Fable 5.2', 'Claude Code', 'Claude for web development', 'AI coding tools'],
    body: [
      { t: 'p', text: 'Claude is Anthropic\'s family of AI models, and Claude Code is its coding tool that works in the terminal, reads and edits project files and runs commands. Claude Fable 5.2 was released on November 9, 2026 and became the default model in Claude Code. Facts below come from public reports, so verify current details on Anthropic\'s site.' },
      { t: 'h2', text: 'What stands out for web work' },
      { t: 'ul', items: ['Vision: Anthropic says the Fable 5 family can rebuild a web app\'s front end from screenshots, and one demo turned a screenshot and URL into an editable WordPress block theme.', 'Long projects: Claude Code can plan, edit many files and run tests across a codebase, with a context window of about one million tokens.', 'Effort levels: you can choose low to max effort, which is your main control over speed and cost.', 'Price: listed at $8 per million input tokens and $40 per million output tokens for Fable 5.2, with cheaper models such as Opus 5.5, Sonnet 5.5 and Haiku 5.5 available for lighter tasks.'] },
      { t: 'fig', kind: 'steps', title: 'A sensible way to use AI on a website', items: ['Write a clear brief', 'Let AI draft', 'Review the code', 'Test on devices', 'Launch'] },
      { t: 'h2', text: 'Where it fits in a web project' },
      { t: 'p', text: 'Good uses include scaffolding a Next.js page, converting a design reference into responsive markup, refactoring repeated code, writing tests and explaining unfamiliar theme files. For CMS projects such as Shopify, WordPress or Wix, it helps with custom sections and snippets, while the platform setup and content strategy still need human decisions.' },
      { t: 'h2', text: 'Cautions' },
      { t: 'ul', items: ['Cost: viral demos that build whole apps from one prompt can run for hours and cost hundreds of dollars in tokens, so set effort and budget limits.', 'Maintainability: someone still has to understand the code later, change features safely and fix performance problems.', 'Safety rules: some cybersecurity and biology requests are limited by design.', 'Review everything that handles payments, logins or customer data.'] },
      { t: 'h2', text: 'The practical takeaway' },
      { t: 'p', text: 'AI tools make developers faster at the repetitive parts. They do not replace understanding your customers, choosing the right platform or testing the finished site. The best results come from a developer who uses these tools with good judgement.' },
      { t: 'tip', text: 'Need a fast, clean website without the guesswork? Send me your idea and I will outline the platform, pages and timeline.' }
    ]
  },
  {
    slug: 'deepseek-v4-1-flash-for-web-developers',
    title: 'DeepSeek V4.1 Flash: A Low-Cost AI Model for Web Developers',
    excerpt: 'DeepSeek V4.1 Flash is an open, low-priced model released in September 2026. Here is what it offers developers and what to check before relying on it.',
    category: 'AI Tools',
    coverText: 'DeepSeek V4.1 Flash',
    date: '2026-12-19',
    keywords: ['DeepSeek V4.1 Flash', 'DeepSeek for coding', 'cheap AI model', 'open source AI model'],
    body: [
      { t: 'p', text: 'DeepSeek announced V4.1 Flash on September 10, 2026. It is positioned as a smaller, cheaper model that still performs well, and its weights are published openly. Here is a plain summary for developers and site owners, based on DeepSeek\'s own announcement and technical listings.' },
      { t: 'h2', text: 'Key facts' },
      { t: 'ul', items: ['Size and design: a 552B-parameter Mixture-of-Experts model with a new encoder-decoder design that activates only a small part of the model for each step (about 8B for input and 16B for output).', 'Multimodal: it understands images as well as text, which helps with screenshots and design references.', 'Long context: up to one million tokens.', 'Smaller cache: DeepSeek says it needs much less cache memory than the previous generation, which lowers costs for agent-style work.', 'API: use the model name deepseek-flash. Reported prices are about $0.30 per million input tokens and $1.20 per million output tokens, with cheaper cached and off-peak rates. Confirm current prices on DeepSeek\'s site.', 'Open weights: published under the MIT license, so teams can run it themselves.'] },
      { t: 'fig', kind: 'compare', title: 'Why developers look at it', label1: 'Strengths', items: ['Very low token price', 'Open weights', 'Handles images and long files'], label2: 'Check first', items2: ['Quality on your own tasks', 'Data and privacy policy', 'Peak and off-peak limits'] },
      { t: 'h2', text: 'Where it can fit in web work' },
      { t: 'p', text: 'A low-cost model suits high-volume jobs: generating product descriptions in bulk, summarising pages, drafting alt text, writing small scripts, or powering an internal helper. Developers can also compare it with larger models on the same task and choose the cheapest one that is good enough.' },
      { t: 'h2', text: 'What to check before using it' },
      { t: 'ul', items: ['Test on your real tasks. Published benchmarks come from the vendor and do not guarantee results on your project.', 'Privacy: decide what data may be sent to a hosted API, and avoid customer data unless your policy allows it.', 'Reliability: pricing and availability rules, including peak and off-peak times, can change.', 'Review output the same way you would review any generated code or copy.'] },
      { t: 'h2', text: 'Bottom line' },
      { t: 'p', text: 'Cheaper models make AI practical for smaller budgets, but they do not change what makes a website succeed: a clear offer, a fast and well-structured site and content that answers real questions.' },
      { t: 'tip', text: 'Planning a website and unsure where AI helps and where it does not? Message me and I will give you a straight answer.' }
    ]
  },
  {
    slug: 'website-redesign-checklist',
    title: 'Website Redesign Checklist: Refresh Your Site Without Losing Traffic',
    excerpt: 'A redesign can lift conversions, or quietly wipe out your Google rankings. Use this checklist to redesign safely.',
    category: 'Web Design',
    coverText: 'Redesign',
    date: '2026-12-19',
    keywords: ['website redesign checklist', 'website redesign', 'redesign without losing SEO', 'website redesign services'],
    body: [
      { t: 'p', text: 'Most redesigns fail for one of two reasons: they look better but do not convert any better, or they lose search traffic because old pages vanish. This checklist helps you avoid both.' },
      { t: 'h2', text: '1. Define why you are redesigning' },
      { t: 'p', text: 'Write down the goal: more enquiries, more online sales, a clearer brand or an easier site to manage. A goal gives you a way to judge the result.' },
      { t: 'h2', text: '2. Audit what you have' },
      { t: 'p', text: 'List your pages, which ones bring traffic, which ones bring enquiries or sales and which ones nobody visits. Keep the winners, improve the average ones and remove only what truly has no value.' },
      { t: 'fig', kind: 'steps', title: 'Safe redesign flow', items: ['Audit', 'Plan structure', 'Design', 'Build', 'Redirects and launch'] },
      { t: 'h2', text: '3. Protect your SEO' },
      { t: 'ul', items: ['Keep a list of every current URL and map each to its new address', 'Set up 301 redirects for any URL that changes', 'Carry over titles, descriptions and headings that already perform', 'Keep useful content rather than deleting it', 'Submit the new sitemap after launch'] },
      { t: 'h2', text: '4. Improve structure and navigation' },
      { t: 'p', text: 'Visitors should reach the main pages in one or two clicks. Group services logically, keep the menu short and make the main call to action obvious on every page.' },
      { t: 'h2', text: '5. Design for mobile first' },
      { t: 'p', text: 'Most visitors will see the site on a phone. Design the small screen first, then expand it for tablets and desktops.' },
      { t: 'h2', text: '6. Rebuild for speed' },
      { t: 'p', text: 'A redesign is the best moment to fix speed: smaller images, fewer scripts, clean code and a lean theme or custom build.' },
      { t: 'h2', text: '7. Test before launch' },
      { t: 'p', text: 'Check forms, links, checkout, tracking and every redirect. Test on real devices and at several screen widths.' },
      { t: 'h2', text: '8. Watch after launch' },
      { t: 'p', text: 'For the first weeks, watch Google Search Console for errors, check rankings for key pages and fix anything that broke.' },
      { t: 'tip', text: 'Thinking of redesigning your website? Send me the link and I will tell you what to keep, what to fix and what to rebuild.' }
    ]
  },
  {
    slug: 'website-design-from-scratch-process',
    title: 'How a New Website Is Designed From Scratch: A Step-by-Step Process',
    excerpt: 'Wondering what happens between "I need a website" and a live site? Here is the process, so you know what to expect and what to prepare.',
    category: 'Web Design',
    coverText: 'From scratch',
    date: '2026-12-19',
    keywords: ['website design from scratch', 'custom website design', 'new website process', 'web design process'],
    body: [
      { t: 'p', text: 'A good website starts long before any design appears on screen. Here is the process I follow when a client needs a brand-new website, in plain language.' },
      { t: 'h2', text: 'Step 1: Goals and audience' },
      { t: 'p', text: 'We talk about what the site must achieve and who it is for. A site that tries to speak to everyone usually convinces no one.' },
      { t: 'h2', text: 'Step 2: Sitemap and content plan' },
      { t: 'p', text: 'Next comes the list of pages and what each one says. Clear page structure helps visitors and also helps search engines understand your business.' },
      { t: 'fig', kind: 'steps', title: 'New website process', items: ['Goals', 'Sitemap', 'Design', 'Build', 'Test and launch'] },
      { t: 'h2', text: 'Step 3: Choose the platform' },
      { t: 'ul', items: ['Shopify for online stores', 'WordPress for content-rich business sites and blogs', 'Wix for quick, simple business sites', 'Next.js for custom, high-performance sites and web tools', 'Another CMS when your project or team needs it'] },
      { t: 'h2', text: 'Step 4: Design the look' },
      { t: 'p', text: 'I shape the layout, colours, fonts and key sections, either in Figma or directly in code. You review it and request changes before the build starts.' },
      { t: 'h2', text: 'Step 5: Build and connect' },
      { t: 'p', text: 'The design becomes a responsive website with forms, integrations, analytics and a content system you can edit.' },
      { t: 'h2', text: 'Step 6: Test, launch and hand over' },
      { t: 'p', text: 'We test on real devices, fix issues, set up SEO basics and launch. You get a walkthrough so you can update the site yourself, and support is available afterwards.' },
      { t: 'h2', text: 'What to prepare' },
      { t: 'ul', items: ['Your logo and brand colours, if you have them', 'A list of services or products and what makes you different', 'Photos or a plan to get them', 'Examples of websites you like', 'Your target launch date and budget range'] },
      { t: 'tip', text: 'Ready to start a new website? Tell me about your business and I will suggest the pages, platform and next steps.' }
    ]
  },
  {
    slug: 'ecommerce-cro-quick-wins',
    title: 'E-commerce CRO: 9 Quick Wins to Turn More Visitors Into Buyers',
    excerpt: 'Before you pay for more traffic, make sure the traffic you already have can buy. These are the conversion fixes I look at first on an online store.',
    category: 'CRO',
    coverText: 'More sales',
    date: '2026-12-19',
    keywords: ['e-commerce CRO', 'conversion rate optimization', 'increase online store sales', 'Shopify CRO'],
    body: [
      { t: 'p', text: 'Conversion rate optimization, or CRO, means improving the share of visitors who buy. It is often cheaper than buying more traffic, because you are fixing the leaks in a store you already have. These are changes I review first. Results vary by store, so measure before and after.' },
      { t: 'h2', text: '1. Make the product page answer every question' },
      { t: 'p', text: 'Show clear photos, size or variant details, price, delivery time and returns near the buy button. If shoppers must hunt for basics, many will leave.' },
      { t: 'h2', text: '2. Use a clear, single call to action' },
      { t: 'p', text: 'The add-to-cart button should be easy to see and easy to tap on a phone. Avoid competing buttons that pull attention away.' },
      { t: 'h2', text: '3. Fix mobile first' },
      { t: 'p', text: 'Most shoppers browse on phones. Check that images load fast, menus are simple, filters work and the cart is easy to reach.' },
      { t: 'h2', text: '4. Show trust signals' },
      { t: 'p', text: 'Real reviews, secure payment icons, clear contact details and a visible returns policy reduce hesitation. Only show proof that is real.' },
      { t: 'fig', kind: 'steps', title: 'CRO loop', items: ['Find the leak', 'Choose one change', 'Test it', 'Measure', 'Keep or revert'] },
      { t: 'h2', text: '5. Be upfront about shipping costs' },
      { t: 'p', text: 'Surprise fees at checkout are a leading reason for abandoned carts. Show delivery costs and times early.' },
      { t: 'h2', text: '6. Shorten checkout' },
      { t: 'p', text: 'Remove unneeded fields, offer guest checkout and provide the payment methods your customers expect.' },
      { t: 'h2', text: '7. Speed up the store' },
      { t: 'p', text: 'Slow pages lose shoppers. Compress images, remove unused apps and keep scripts light.' },
      { t: 'h2', text: '8. Improve search and navigation' },
      { t: 'p', text: 'Clear categories and a useful search box help shoppers find products quickly. Check what people search for and make sure results make sense.' },
      { t: 'h2', text: '9. Follow up on abandoned carts' },
      { t: 'p', text: 'A simple, polite reminder email can recover some lost sales. Keep it helpful rather than pushy.' },
      { t: 'h2', text: 'Test one change at a time' },
      { t: 'p', text: 'Change one thing, give it enough time and compare results. Several changes at once make it impossible to know what worked.' },
      { t: 'tip', text: 'Want a store review with a prioritised list of improvements? Send me your store link and I will point out the biggest opportunities.' }
    ]
  }
]

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)
export const postsByCategory = (c: Category) => POSTS.filter((p) => p.category === c)
export const relatedPosts = (p: Post, n = 3) => [...POSTS.filter((x) => x.slug !== p.slug && x.category === p.category), ...POSTS.filter((x) => x.slug !== p.slug && x.category !== p.category)].slice(0, n)
