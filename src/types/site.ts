export interface SiteIdentity {
  readonly name: string
  readonly handle: string
  readonly role: string
  readonly location: string
  readonly timezone: string
  readonly availability: string
  readonly email: string
  readonly phone?: string
  readonly whatsappUrl?: string
  readonly githubUrl: string
  readonly linkedinUrl?: string
}

export interface NavItem {
  readonly id: 'home' | 'about' | 'work' | 'contact'
  readonly label: string
  readonly href: string
}

export interface StackGroup {
  readonly category: string
  readonly items: readonly string[]
}

export interface AboutFact {
  readonly label: string
  readonly value: string
  readonly detail?: string
}

export interface AboutContent {
  readonly eyebrow: string
  readonly headline: string
  readonly lead: string
  readonly paragraphs: readonly string[]
  readonly facts: readonly AboutFact[]
  readonly stack: readonly StackGroup[]
}

export interface HeroContent {
  readonly eyebrow: string
  readonly headline: string
  readonly subtitle: string
  readonly primaryCta: {
    readonly label: string
    readonly href: string
  }
  readonly secondaryCta: {
    readonly label: string
    readonly href: string
  }
  readonly snapshot: readonly {
    readonly label: string
    readonly value: string
  }[]
}

export interface ContactContent {
  readonly eyebrow: string
  readonly headline: string
  readonly description: string
}
