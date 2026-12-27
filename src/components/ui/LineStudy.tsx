import { motion, useReducedMotion } from 'motion/react'
import { cn, EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib'

export interface LineStudyProps {
  className?: string
}

const STUDY_LINES = [
  { top: '18%', width: '72%', tone: 'bg-border-default', delay: 0.04 },
  { top: '30%', width: '48%', tone: 'bg-border-subtle', delay: 0.12 },
  { top: '42%', width: '84%', tone: 'bg-border-default', delay: 0.2 },
  { top: '54%', width: '36%', tone: 'bg-accent-hover', delay: 0.28 },
  { top: '66%', width: '64%', tone: 'bg-border-subtle', delay: 0.36 },
] as const

/**
 * A quiet, image-free study that echoes the hero's orbital drawing without
 * repeating it. Hairlines settle into place as the section enters the viewport.
 */
export function LineStudy({ className }: LineStudyProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative aspect-[5/4] w-full overflow-hidden border border-border-subtle bg-bg-primary',
        className,
      )}
    >
      <div className="absolute inset-y-0 left-1/3 w-px bg-border-subtle/70" />
      <div className="absolute inset-y-0 left-2/3 w-px bg-border-subtle/40" />

      {STUDY_LINES.map((line) => (
        <motion.div
          key={line.top}
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, delay: line.delay, ease: EASE_EDITORIAL }}
          style={{ top: line.top, width: line.width }}
          className={cn('absolute left-[10%] h-px origin-left', line.tone)}
        />
      ))}

      <motion.span
        initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, delay: 0.62, ease: EASE_EDITORIAL }}
        className="absolute left-[45%] top-[54%] h-1.5 w-1.5 rounded-full bg-accent"
      />

      <span className="absolute -top-px left-0 h-3 w-px bg-accent" />
      <span className="absolute -left-px top-0 h-px w-3 bg-accent" />
      <span className="absolute -bottom-px right-0 h-3 w-px bg-border-strong" />
      <span className="absolute -right-px bottom-0 h-px w-3 bg-border-strong" />

      <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-3 font-mono text-[9px] tracking-[0.16em] text-text-muted uppercase">
        <span>Fig. 02</span>
        <span>Learning by building</span>
      </div>
    </div>
  )
}
