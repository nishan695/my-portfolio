import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react'
import type { NavItem } from '@/types'

interface ActiveSectionState {
  readonly activeSection: NavItem['id']
  readonly setActiveSection: Dispatch<SetStateAction<NavItem['id']>>
}

/**
 * Tracks the section the reader is navigating. Built sections are detected by
 * the reading line; remaining destinations are compact site-index anchors, so
 * click intent wins there. Returning to the top resets the state.
 */
export function useActiveSection(
  ids: readonly NavItem['id'][],
): ActiveSectionState {
  const [activeSection, setActiveState] = useState<NavItem['id']>(
    ids[0] ?? 'home',
  )
  const requestedSection = useRef<NavItem['id'] | null>(null)

  const setActiveSection = useCallback<Dispatch<SetStateAction<NavItem['id']>>>(
    (value) => {
      const next =
        typeof value === 'function' ? value(activeSection) : value
      requestedSection.current = next
      setActiveState(next)
    },
    [activeSection],
  )

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    const updateActiveSection = () => {
      if (window.scrollY <= 24) {
        requestedSection.current = null
        setActiveState(ids[0] ?? 'home')
        return
      }

      if (requestedSection.current) return

      const readingLine = window.innerHeight * 0.4

      // Built sections own real vertical space; the one under the reading line wins.
      for (const element of elements) {
        const rect = element.getBoundingClientRect()
        if (rect.top <= readingLine && rect.bottom > readingLine) {
          setActiveState(element.id as NavItem['id'])
          return
        }
      }

      // Remaining targets are compact index anchors, so use proximity instead.
      const anchorLine = window.innerHeight * 0.72
      let closestId: NavItem['id'] = ids[0] ?? 'home'
      let closestDistance = Number.POSITIVE_INFINITY

      for (const element of elements) {
        const distance = Math.abs(
          element.getBoundingClientRect().top - anchorLine,
        )
        if (distance < closestDistance) {
          closestDistance = distance
          closestId = element.id as NavItem['id']
        }
      }

      setActiveState(closestId)
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [ids])

  return { activeSection, setActiveSection }
}
