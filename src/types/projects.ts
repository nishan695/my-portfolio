export type ProjectVisualType =
  | 'technology'
  | 'mobile-pos'
  | 'restaurant-desktop'

export interface Project {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly role: string
  readonly status?: {
    readonly label: string
    readonly tone: 'live' | 'progress'
  }
  readonly technologies: readonly string[]
  readonly websiteUrl?: string
  readonly githubUrl?: string
  readonly image?: string
  readonly visualType?: ProjectVisualType
}

export interface WorkContent {
  readonly eyebrow: string
  readonly headline: string
  readonly subtitle: string
  readonly emptyTitle: string
  readonly emptyDescription: string
}
