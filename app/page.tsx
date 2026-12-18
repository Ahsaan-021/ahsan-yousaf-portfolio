import AppShell from '@/components/AppShell'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Work from '@/components/Work'
import Services from '@/components/Services'
import About from '@/components/About'
import Process from '@/components/Process'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <AppShell>
      <main id="top">
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </AppShell>
  )
}
