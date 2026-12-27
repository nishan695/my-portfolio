import { motion, type Variants } from 'motion/react'
import { Container } from '@/components/layout'
import { ABOUT_CONTENT } from '@/data'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib'

const revealGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const revealItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
}

export function About() {
  const { eyebrow, headline, lead, paragraphs, facts, stack } = ABOUT_CONTENT

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-border-subtle bg-bg-primary py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <motion.div
          variants={revealGroup}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.p
            variants={revealItem}
            className="font-mono text-xs font-medium tracking-wider text-accent-hover uppercase"
          >
            {eyebrow}
          </motion.p>
          <motion.h2
            id="about-title"
            variants={revealItem}
            className="mt-3 max-w-[24ch] text-headline font-bold text-text-primary"
          >
            {headline}
          </motion.h2>
        </motion.div>

        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          {/* Left: Bio & key background facts */}
          <motion.div
            variants={revealGroup}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-6"
          >
            <motion.p
              variants={revealItem}
              className="text-lg leading-relaxed font-medium text-text-primary sm:text-xl"
            >
              {lead}
            </motion.p>

            <div className="space-y-4">
              {paragraphs.map((paragraph) => (
                <motion.p
                  key={paragraph.slice(0, 24)}
                  variants={revealItem}
                  className="text-sm leading-relaxed text-text-secondary sm:text-base"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.dl
              variants={revealItem}
              className="grid gap-4 pt-2 sm:grid-cols-2"
            >
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-border-default bg-bg-secondary p-4"
                >
                  <dt className="font-mono text-[11px] tracking-wider text-text-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-text-primary">
                    {fact.value}
                  </dd>
                  {fact.detail && (
                    <dd className="mt-1 text-xs leading-relaxed text-text-secondary">
                      {fact.detail}
                    </dd>
                  )}
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Right: Tech stack & tools */}
          <motion.div
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="rounded-xl border border-border-default bg-bg-secondary p-6"
          >
            <h3 className="text-sm font-semibold text-text-primary">
              Tech Stack &amp; Tools
            </h3>
            <p className="mt-1 text-xs text-text-muted">
              Technologies I use regularly to build and ship products.
            </p>

            <div className="mt-6 space-y-5">
              {stack.map((group) => (
                <div key={group.category}>
                  <p className="font-mono text-[11px] tracking-wider text-text-muted uppercase">
                    {group.category}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-border-default bg-bg-tertiary px-2.5 py-1 font-mono text-xs text-text-primary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
