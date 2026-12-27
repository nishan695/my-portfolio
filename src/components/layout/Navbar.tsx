import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, type Variants } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { NAV_ITEMS, SITE_IDENTITY } from '@/data'
import { cn, EASE_EDITORIAL } from '@/lib'
import type { NavItem } from '@/types'

export interface NavbarProps {
  activeSection?: NavItem['id']
  onNavigate?: (event: MouseEvent<HTMLAnchorElement>, item: NavItem) => void
}

const headerVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_EDITORIAL },
  },
}

export function Navbar({ activeSection = 'home', onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMenuOpen])

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) => {
    setIsMenuOpen(false)
    onNavigate?.(event, item)
  }

  const contactItem = NAV_ITEMS.find((item) => item.id === 'contact') ?? NAV_ITEMS[3]

  return (
    <motion.header
      variants={headerVariants}
      initial="hidden"
      animate="visible"
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ease-[var(--ease-editorial)]',
        isScrolled || isMenuOpen
          ? 'border-b border-border-default bg-bg-primary/90 backdrop-blur-md'
          : 'border-b border-transparent bg-bg-primary/60 backdrop-blur-sm',
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <a
          href="#home"
          onClick={(event) => handleLinkClick(event, NAV_ITEMS[0])}
          aria-label={`${SITE_IDENTITY.name} — Back to top`}
          className="group inline-flex items-baseline font-sans text-lg font-semibold tracking-[-0.03em] text-text-primary transition-opacity duration-200 hover:opacity-85"
        >
          <span>{SITE_IDENTITY.handle.replace('.', '')}</span>
          <span className="text-accent-hover">.</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-8">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeSection

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleLinkClick(event, item)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150',
                      isActive
                        ? 'bg-bg-tertiary text-text-primary'
                        : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <Button
            href={contactItem.href}
            onClick={(event) => handleLinkClick(event, contactItem)}
            variant="primary"
            size="sm"
          >
            <span>Get in touch</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Button>
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-default bg-bg-secondary text-text-primary transition-colors duration-200 hover:border-border-strong md:hidden"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Menu aria-hidden="true" className="h-4 w-4" />
          )}
        </button>
      </Container>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="border-t border-border-subtle bg-bg-primary md:hidden"
          >
            <Container className="flex min-h-[calc(100svh-72px)] flex-col justify-between py-8">
              <ul className="space-y-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.id === activeSection

                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(event) => handleLinkClick(event, item)}
                        aria-current={isActive ? 'location' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-lg px-4 py-3.5 text-lg font-medium transition-colors duration-150',
                          isActive
                            ? 'bg-bg-tertiary text-text-primary'
                            : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary',
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent-hover" />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="space-y-4 border-t border-border-subtle pt-6">
                <Button
                  href={contactItem.href}
                  onClick={(event) => handleLinkClick(event, contactItem)}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Button>

                <div className="flex items-center justify-between font-mono text-xs text-text-muted">
                  <span>{SITE_IDENTITY.name}</span>
                  <span>{SITE_IDENTITY.location}</span>
                </div>
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
