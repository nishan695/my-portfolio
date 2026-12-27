import { MotionConfig } from 'motion/react'
import { Navbar, SiteFooter } from '@/components/layout'
import { WelcomeOverlay } from '@/components/ui'
import { NAV_ITEMS } from '@/data'
import { useActiveSection, useSmoothScroll } from '@/hooks'
import { About, Contact, Hero, Work } from '@/sections'

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export default function App() {
  useSmoothScroll()
  const { activeSection, setActiveSection } = useActiveSection(SECTION_IDS)

  return (
    <MotionConfig reducedMotion="user">
      <WelcomeOverlay />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={(_, item) => setActiveSection(item.id)}
      />

      <main id="main-content" className="bg-bg-primary text-text-primary">
        <Hero />
        <About />
        <Work />
        <Contact />
      </main>

      <SiteFooter />
    </MotionConfig>
  )
}
