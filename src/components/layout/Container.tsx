import type { ComponentPropsWithoutRef, ElementType } from 'react'
import { cn } from '@/lib'

export interface ContainerProps<T extends ElementType = 'div'> {
  as?: T
  className?: string
}

export function Container<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ContainerProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ContainerProps<T>>) {
  const Component = as ?? 'div'

  return (
    <Component
      className={cn(
        'mx-auto w-full max-w-[var(--container-max)] px-[var(--container-pad)]',
        className,
      )}
      {...props}
    />
  )
}
