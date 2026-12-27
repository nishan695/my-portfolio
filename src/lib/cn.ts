type ClassValue = string | false | null | undefined

/**
 * Joins conditional class names into a single trimmed string.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(' ')
}
