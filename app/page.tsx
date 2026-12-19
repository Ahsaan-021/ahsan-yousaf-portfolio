import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Work from '@/components/Work'
import Services from '@/components/Services'
import About from '@/components/About'
import Reviews from '@/components/Reviews'
import BlogSection from '@/components/BlogSection'
import Process from '@/components/Process'
import ContactCta from '@/components/ContactCta'

export default function Page() {
  return (
    <main id="top">
      <Hero />
      <Marquee />
      <Work />
      <Services />
      <Reviews />
      <About />
      <BlogSection />
      <Process />
      <ContactCta />
    </main>
  )
}
