import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react'
import { EASE_EDITORIAL } from '@/lib'

const WORDS = ['Welcome', 'to', 'my', 'digital', 'space'] as const

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.12,
      staggerChildren: 0.16,
    },
  },
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.38, ease: EASE_EDITORIAL },
  },
}

export function WelcomeOverlay() {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(!prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion || !visible) return

    // ~1.14s for all 5 words to stagger in + ~1.1s reading pause.
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 2250)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        setVisible(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [prefersReducedMotion, visible])

  const dismiss = () => setVisible(false)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="button"
          tabIndex={0}
          aria-label="Skip welcome intro"
          onClick={dismiss}
          onTouchStart={dismiss}
          initial={{ opacity: 1, backdropFilter: 'blur(22px)' }}
          animate={{ opacity: 1, backdropFilter: 'blur(22px)' }}
          exit={{
            opacity: 0,
            backdropFilter: 'blur(0px)',
            transition: { duration: 0.55, ease: EASE_EDITORIAL },
          }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-bg-primary/85 px-6 select-none"
        >
          <motion.p
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{
              opacity: 0,
              y: -8,
              filter: 'blur(6px)',
              transition: { duration: 0.35, ease: EASE_EDITORIAL },
            }}
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center font-sans text-2xl font-semibold tracking-[-0.03em] text-text-primary sm:gap-x-3 sm:text-4xl"
          >
            {WORDS.map((word, index) => (
              <motion.span
                key={word}
                variants={wordVariants}
                className="inline-block"
              >
                {word}
                {index === WORDS.length - 1 && (
                  <span className="text-accent-hover">.</span>
                )}
              </motion.span>
            ))}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
