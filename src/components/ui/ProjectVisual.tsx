import type { ReactElement } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn, EASE_EDITORIAL } from '@/lib'
import type { ProjectVisualType } from '@/types'

export interface ProjectVisualProps {
  type: ProjectVisualType
  title: string
  className?: string
}

function BrowserChrome({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-3 py-2 sm:px-4">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-text-muted/50" />
        <span className="h-1.5 w-1.5 rounded-full bg-text-muted/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
      </div>
      <span className="truncate font-mono text-[8px] tracking-[0.16em] text-text-muted uppercase sm:text-[9px]">
        {label}
      </span>
      <span className="hidden w-10 sm:block" aria-hidden="true" />
    </div>
  )
}

function TechnologyVisual() {
  return (
    <div className="flex h-full flex-col bg-bg-primary">
      <BrowserChrome label="yuvora.tech" />
      <div className="relative flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[8px] tracking-[0.2em] text-accent-hover uppercase sm:text-[9px]">
              Technology / Products
            </p>
            <p className="mt-3 font-sans text-[clamp(1.35rem,3.2vw,2.4rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-text-primary">
              YUVORA
              <span className="text-accent">.</span>
            </p>
            <p className="mt-2 max-w-[22ch] font-serif text-xs leading-relaxed text-text-secondary italic sm:text-sm">
              Practical software for real-world work.
            </p>
          </div>
          <div className="hidden shrink-0 grid-cols-2 gap-1 sm:grid">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={cn(
                  'h-5 w-5 border',
                  i === 1 ? 'border-accent-border bg-accent-subtle' : 'border-border-subtle',
                )}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 h-px w-full bg-border-subtle">
          <div className="h-px w-1/3 bg-accent-hover/80" />
        </div>

        <div className="mt-5 grid flex-1 grid-cols-3 gap-2 sm:gap-3">
          {[
            { label: 'Products', value: 'Built for use' },
            { label: 'Solutions', value: 'Clear systems' },
            { label: 'Approach', value: 'Purposeful' },
          ].map((item, i) => (
            <div
              key={item.label}
              className={cn(
                'flex flex-col justify-between border p-2 sm:p-3',
                i === 0
                  ? 'border-accent-border bg-accent-subtle/40'
                  : 'border-border-subtle bg-bg-secondary/40',
              )}
            >
              <span className="font-mono text-[7px] tracking-[0.14em] text-text-muted uppercase sm:text-[8px]">
                0{i + 1}
              </span>
              <div className="mt-6 sm:mt-10">
                <p className="font-sans text-[9px] font-medium text-text-primary sm:text-[11px]">
                  {item.label}
                </p>
                <p className="mt-1 font-mono text-[7px] tracking-[0.08em] text-text-muted uppercase sm:text-[8px]">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between font-mono text-[7px] tracking-[0.14em] text-text-muted uppercase sm:text-[8px]">
          <span>Company website</span>
          <span className="flex items-center gap-2">
            <span className="h-px w-6 bg-border-strong" />
            <span>Scroll</span>
          </span>
        </div>
      </div>
    </div>
  )
}

function MobilePosVisual() {
  const items = [
    { name: 'Milk Tea', qty: '2', price: '240' },
    { name: 'Coffee', qty: '1', price: '180' },
    { name: 'Sandwich', qty: '1', price: '220' },
  ]

  return (
    <div className="flex h-full items-end justify-center bg-bg-primary px-4 pt-6 pb-0 sm:px-8 sm:pt-8">
      <div className="w-full max-w-[240px] rounded-t-[1.6rem] border border-b-0 border-border-strong bg-bg-secondary p-2.5 pb-0 shadow-[0_0_0_1px_rgba(242,239,233,0.03)] sm:max-w-[270px]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border-strong" />
        <div className="rounded-t-[1rem] border border-b-0 border-border-subtle bg-bg-primary px-3 pt-3 pb-4 sm:px-4 sm:pt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[7px] tracking-[0.16em] text-accent-hover uppercase">
                Yuvora POS
              </p>
              <p className="mt-1 font-sans text-sm font-semibold tracking-[-0.02em] text-text-primary">
                New sale
              </p>
            </div>
            <span className="rounded-[2px] border border-accent-border bg-accent-subtle px-2 py-1 font-mono text-[7px] tracking-[0.12em] text-accent-hover uppercase">
              Open
            </span>
          </div>

          <div className="mt-4 space-y-2">
            {items.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 border-b border-border-subtle pb-2"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center border border-border-subtle font-mono text-[7px] text-text-muted">
                    {item.qty}
                  </span>
                  <span className="font-sans text-[10px] text-text-secondary sm:text-[11px]">
                    {item.name}
                  </span>
                </div>
                <span className="font-mono text-[9px] text-text-primary">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-1.5 font-mono text-[8px] tracking-[0.06em] text-text-muted uppercase">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-text-secondary">640</span>
            </div>
            <div className="flex justify-between text-text-primary">
              <span>Total</span>
              <span>640</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {['7', '8', '9', '+', '4', '5', '6', '−', '1', '2', '3', 'C'].map(
              (key) => (
                <div
                  key={key}
                  className={cn(
                    'flex h-7 items-center justify-center border font-mono text-[9px]',
                    key === 'C'
                      ? 'border-accent-border bg-accent-subtle text-accent-hover'
                      : 'border-border-subtle bg-bg-secondary/40 text-text-secondary',
                  )}
                >
                  {key}
                </div>
              ),
            )}
          </div>

          <div className="mt-3 flex items-center justify-center border border-accent-border bg-accent px-3 py-2 font-mono text-[8px] tracking-[0.16em] text-text-inverse uppercase">
            Charge payment
          </div>
        </div>
      </div>
    </div>
  )
}

function RestaurantVisual() {
  const tables = [
    { name: 'T-01', state: 'Active', tone: 'accent' },
    { name: 'T-02', state: 'Free', tone: 'muted' },
    { name: 'T-03', state: 'Bill', tone: 'warm' },
    { name: 'T-04', state: 'Active', tone: 'accent' },
    { name: 'T-05', state: 'Free', tone: 'muted' },
    { name: 'T-06', state: 'Reserved', tone: 'warm' },
  ] as const

  return (
    <div className="flex h-full flex-col bg-bg-primary">
      <BrowserChrome label="restaurant workspace" />
      <div className="grid min-h-0 flex-1 grid-cols-[72px_minmax(0,1fr)] sm:grid-cols-[96px_minmax(0,1fr)]">
        <aside className="border-r border-border-subtle p-2 sm:p-3">
          <p className="font-mono text-[7px] tracking-[0.16em] text-accent-hover uppercase sm:text-[8px]">
            RMS
          </p>
          <div className="mt-4 space-y-2">
            {['Floor', 'Orders', 'Menu', 'Staff'].map((item, i) => (
              <div
                key={item}
                className={cn(
                  'border px-1.5 py-1.5 font-mono text-[7px] tracking-[0.08em] uppercase sm:px-2 sm:text-[8px]',
                  i === 0
                    ? 'border-accent-border bg-accent-subtle text-accent-hover'
                    : 'border-transparent text-text-muted',
                )}
              >
                {item}
              </div>
            ))}
          </div>
        </aside>

        <div className="min-w-0 p-3 sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-sans text-[11px] font-medium text-text-primary sm:text-sm">
                Floor overview
              </p>
              <p className="mt-1 font-mono text-[7px] tracking-[0.14em] text-text-muted uppercase sm:text-[8px]">
                Evening service
              </p>
            </div>
            <span className="border border-border-subtle px-2 py-1 font-mono text-[7px] tracking-[0.12em] text-text-muted uppercase sm:text-[8px]">
              Live board
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {tables.map((table) => (
              <div
                key={table.name}
                className={cn(
                  'border p-2 sm:p-3',
                  table.tone === 'accent'
                    ? 'border-accent-border bg-accent-subtle/30'
                    : 'border-border-subtle bg-bg-secondary/30',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[10px] font-medium text-text-primary sm:text-[11px]">
                    {table.name}
                  </span>
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      table.tone === 'accent'
                        ? 'bg-accent-hover'
                        : table.tone === 'warm'
                          ? 'bg-text-secondary/60'
                          : 'bg-text-muted/40',
                    )}
                  />
                </div>
                <p className="mt-4 font-mono text-[7px] tracking-[0.14em] text-text-muted uppercase sm:text-[8px]">
                  {table.state}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 border border-border-subtle bg-bg-secondary/20 p-2 sm:p-3">
            <div className="flex items-center justify-between font-mono text-[7px] tracking-[0.12em] text-text-muted uppercase sm:text-[8px]">
              <span>Order queue</span>
              <span className="text-accent-hover">03 active</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {['Table 01 — preparing', 'Table 04 — served', 'Table 03 — billing'].map(
                (row, i) => (
                  <div key={row} className="flex items-center gap-2">
                    <span
                      className={cn(
                        'h-px w-3',
                        i === 0 ? 'bg-accent-hover' : 'bg-border-strong',
                      )}
                    />
                    <span className="font-mono text-[7px] tracking-[0.06em] text-text-secondary uppercase sm:text-[8px]">
                      {row}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const VISUALS: Record<ProjectVisualType, () => ReactElement> = {
  technology: TechnologyVisual,
  'mobile-pos': MobilePosVisual,
  'restaurant-desktop': RestaurantVisual,
}

export function ProjectVisual({ type, title, className }: ProjectVisualProps) {
  const reduceMotion = useReducedMotion()
  const Visual = VISUALS[type]

  return (
    <motion.div
      aria-label={`${title} interface study`}
      role="img"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
      className={cn(
        'group relative overflow-hidden border border-border-subtle bg-bg-secondary',
        className,
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(242,239,233,0.02),transparent_30%)]" />
      <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/3]">
        <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.01] motion-reduce:transform-none">
          <Visual />
        </div>
      </div>
      <div className="relative flex items-center justify-between gap-3 border-t border-border-subtle px-3 py-2 font-mono text-[8px] tracking-[0.14em] text-text-muted uppercase sm:px-4 sm:text-[9px]">
        <span>Interface study</span>
        <span className="text-text-muted/70">Not a product screenshot</span>
      </div>
    </motion.div>
  )
}
