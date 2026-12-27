import { useEffect, useState } from 'react'
import { motion, type Variants } from 'motion/react'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { Container } from '@/components/layout'
import { Button, GitHubIcon, LinkedInIcon } from '@/components/ui'
import { HERO_CONTENT, SITE_IDENTITY } from '@/data'
import { EASE_EDITORIAL } from '@/lib'
import nishanPhoto from '@/assets/nishan.jpg'

const revealGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
}

const revealItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
}

function formatLocalTime(): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: SITE_IDENTITY.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

function LocalTime() {
  const [time, setTime] = useState(formatLocalTime)

  useEffect(() => {
    const interval = window.setInterval(() => setTime(formatLocalTime()), 30_000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <span aria-label={`Local time in ${SITE_IDENTITY.location}`}>
      {time} NPT
    </span>
  )
}

export function Hero() {
  const { eyebrow, headline, subtitle, primaryCta, secondaryCta, snapshot } =
    HERO_CONTENT

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-[72px]"
    >
      {/* Subtle top ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent-subtle blur-[120px]"
      />

      <Container className="flex min-h-[calc(100svh-72px)] flex-col justify-center py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)] lg:gap-16">
          <motion.div
            variants={revealGroup}
            initial="hidden"
            animate="visible"
            className="min-w-0"
          >
            <motion.div
              variants={revealItem}
              className="inline-flex items-center gap-2.5 rounded-full border border-border-default bg-bg-secondary px-3.5 py-1.5 text-xs font-medium text-text-secondary"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-hover opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-hover" />
              </span>
              <span>{eyebrow}</span>
            </motion.div>

            <motion.h1
              id="hero-title"
              variants={revealItem}
              className="mt-6 max-w-[16ch] text-display font-bold text-text-primary"
            >
              {headline}
            </motion.h1>

            <motion.p
              variants={revealItem}
              className="mt-6 max-w-[54ch] text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              {subtitle}
            </motion.p>

            <motion.div
              variants={revealItem}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button href={primaryCta.href} variant="primary" size="md">
                <span>{primaryCta.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Button>

              <Button href={secondaryCta.href} variant="secondary" size="md">
                <span>{secondaryCta.label}</span>
              </Button>

              <a
                href={SITE_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-default bg-bg-secondary text-text-secondary transition-colors duration-200 hover:border-border-strong hover:text-text-primary"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              {SITE_IDENTITY.linkedinUrl && (
                <a
                  href={SITE_IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-default bg-bg-secondary text-text-secondary transition-colors duration-200 hover:border-border-strong hover:text-text-primary"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              )}
            </motion.div>
          </motion.div>

          {/* Developer snapshot card */}
          <motion.aside
            variants={revealItem}
            initial="hidden"
            animate="visible"
            aria-label="Developer overview"
            className="rounded-xl border border-border-default bg-bg-secondary p-6 shadow-sm"
          >
            <div className="flex items-center gap-4 border-b border-border-subtle pb-5">
              <img
                src={nishanPhoto}
                alt={SITE_IDENTITY.name}
                className="h-16 w-16 shrink-0 rounded-xl border border-border-default object-cover object-top"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-semibold text-text-primary">
                  {SITE_IDENTITY.name}
                </p>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-text-secondary">
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-accent-hover" />
                  <span className="truncate">{SITE_IDENTITY.location}</span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-text-muted">
                  <LocalTime />
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-4">
              {snapshot.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-border-subtle/70 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="font-mono text-xs text-text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-right text-sm font-medium text-text-primary">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-center justify-between rounded-lg border border-border-subtle bg-bg-tertiary/70 px-3.5 py-2.5 text-xs">
              <span className="text-text-secondary">
                {SITE_IDENTITY.availability}
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 font-medium text-accent-hover hover:underline"
              >
                <span>Reach out</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  )
}
