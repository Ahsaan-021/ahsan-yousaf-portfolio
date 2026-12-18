import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Work from '@/components/Work'
import Services from '@/components/Services'
import About from '@/components/About'
import Process from '@/components/Process'
import ContactCta from '@/components/ContactCta'

export default function Page() {
  return (
    <main id="top">
      <Hero />
      <Marquee />
      <Work />
      <Services />
      <About />
      <Process />
      <ContactCta />
    </main>
  )
}
