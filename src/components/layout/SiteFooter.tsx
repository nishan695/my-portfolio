import { ArrowUp } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { SITE_IDENTITY } from '@/data'

const CURRENT_YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-bg-primary">
      <Container className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted">
          <span className="font-medium text-text-secondary">
            © {CURRENT_YEAR} {SITE_IDENTITY.name}
          </span>
          <span aria-hidden="true" className="text-border-strong">
            ·
          </span>
          <span>{SITE_IDENTITY.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={SITE_IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-text-muted transition-colors duration-150 hover:text-text-primary"
          >
            GitHub
          </a>
          {SITE_IDENTITY.linkedinUrl && (
            <a
              href={SITE_IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-text-muted transition-colors duration-150 hover:text-text-primary"
            >
              LinkedIn
            </a>
          )}
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-md border border-border-default bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-strong hover:text-text-primary"
          >
            <span>Top</span>
            <ArrowUp aria-hidden="true" className="h-3 w-3" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
