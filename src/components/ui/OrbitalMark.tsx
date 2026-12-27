import { motion, useReducedMotion } from 'motion/react'
import { cn, EASE_EDITORIAL } from '@/lib'

export interface OrbitalMarkProps {
  className?: string
  showCaption?: boolean
}

/**
 * A quiet technical drawing that anchors the editorial composition: a framed
 * set of concentric guides, one drawn accent arc and a slowly indexing arm.
 * It is decorative only and never carries content.
 */
export function OrbitalMark({
  className,
  showCaption = true,
}: OrbitalMarkProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className={cn('relative aspect-square w-full', className)}
    >
      <div className="absolute inset-0 border border-border-subtle" />
      <span className="absolute -top-px left-0 h-3 w-px bg-accent" />
      <span className="absolute -left-px top-0 h-px w-3 bg-accent" />
      <span className="absolute -bottom-px right-0 h-3 w-px bg-border-strong" />
      <span className="absolute -right-px bottom-0 h-px w-3 bg-border-strong" />

      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <circle
          cx="100"
          cy="100"
          r="76"
          stroke="var(--border-default)"
          strokeWidth="0.6"
        />
        <circle
          cx="100"
          cy="100"
          r="56"
          stroke="var(--border-subtle)"
          strokeWidth="0.6"
        />
        <circle
          cx="100"
          cy="100"
          r="36"
          stroke="var(--border-subtle)"
          strokeWidth="0.6"
        />
        <path
          d="M100 6V194M6 100H194"
          stroke="var(--border-subtle)"
          strokeWidth="0.5"
        />
        <path
          d="M100 100V24"
          stroke="var(--border-default)"
          strokeWidth="0.5"
        />
        <motion.circle
          cx="100"
          cy="100"
          r="76"
          stroke="var(--accent-hover)"
          strokeWidth="1.5"
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 0.22, opacity: 1 }}
          transition={{ duration: 1.3, delay: 0.5, ease: EASE_EDITORIAL }}
        />
        <circle cx="100" cy="100" r="2.5" fill="var(--text-primary)" />
      </svg>

      <motion.div
        className="absolute inset-0"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, ease: 'linear', repeat: Infinity }}
      >
        <span className="absolute left-1/2 top-[8%] h-7 w-px -translate-x-1/2 bg-accent-hover/80" />
        <span className="absolute left-1/2 top-[5%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent-hover" />
      </motion.div>

      {showCaption && (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-3 font-mono text-[9px] tracking-[0.16em] text-text-muted uppercase">
          <span>Fig. 01</span>
          <span>Build system</span>
        </div>
      )}
    </div>
  )
}
