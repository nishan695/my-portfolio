import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'
import { cn } from '@/lib'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md'

interface BaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined
  }

type ButtonAsAnchor = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string
  }

export type ButtonProps = ButtonAsButton | ButtonAsAnchor

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-sans font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-editorial)] focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-3 focus-visible:outline-accent-hover disabled:pointer-events-none disabled:opacity-50'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-text-primary bg-text-primary text-text-inverse hover:border-accent-hover hover:bg-accent-hover hover:text-text-inverse active:translate-y-px',
  secondary:
    'border border-border-default bg-bg-secondary text-text-primary hover:border-border-strong hover:bg-bg-tertiary active:translate-y-px',
  ghost:
    'border border-transparent bg-transparent text-text-secondary hover:bg-bg-secondary hover:text-text-primary',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-5 text-sm',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  )

  if ('href' in props && props.href !== undefined) {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button
      type={props.type ?? 'button'}
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  )
}
