import { motion, type Variants } from 'motion/react'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { Container } from '@/components/layout'
import { Button, GitHubIcon, ProjectVisual } from '@/components/ui'
import { PROJECTS, SITE_IDENTITY, WORK_CONTENT } from '@/data'
import { cn, EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib'
import type { Project } from '@/types'

const revealGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const revealItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={revealItem}
      aria-labelledby={`project-${project.id}-title`}
      className="group flex flex-col justify-between rounded-xl border border-border-default bg-bg-secondary p-6 transition-colors duration-200 hover:border-border-strong"
    >
      <div>
        {project.image ? (
          <div className="mb-6 overflow-hidden rounded-lg border border-border-subtle bg-bg-tertiary">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          project.visualType && (
            <div className="mb-6 overflow-hidden rounded-lg border border-border-subtle">
              <ProjectVisual type={project.visualType} title={project.title} />
            </div>
          )
        )}

        <div className="flex items-start justify-between gap-4">
          <h3
            id={`project-${project.id}-title`}
            className="text-xl font-semibold tracking-[-0.02em] text-text-primary"
          >
            {project.title}
          </h3>
          {project.status && (
            <span
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px]',
                project.status.tone === 'live'
                  ? 'border-accent-border bg-accent-subtle text-accent-hover'
                  : 'border-border-default bg-bg-tertiary text-text-muted',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  project.status.tone === 'live'
                    ? 'bg-accent-hover'
                    : 'bg-text-muted',
                )}
              />
              {project.status.label}
            </span>
          )}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>

        <p className="mt-4 font-mono text-xs text-text-muted">
          Role: <span className="text-text-secondary">{project.role}</span>
        </p>
      </div>

      <div className="mt-6 border-t border-border-subtle pt-4">
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border-subtle bg-bg-tertiary px-2 py-0.5 font-mono text-[11px] text-text-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>

        {(project.websiteUrl || project.githubUrl) && (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            {project.websiteUrl && (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-text-primary transition-colors hover:text-accent-hover"
              >
                <span>Live site</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Source</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}

function EmptyProjectsState() {
  return (
    <motion.div
      variants={revealItem}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="rounded-xl border border-dashed border-border-default bg-bg-secondary/60 p-8 sm:p-12"
    >
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="max-w-lg space-y-2.5">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-default bg-bg-tertiary text-accent-hover">
            <FolderGit2 aria-hidden="true" className="h-5 w-5" />
          </div>
          <h3 className="pt-1 text-lg font-semibold text-text-primary">
            {WORK_CONTENT.emptyTitle}
          </h3>
          <p className="text-sm leading-relaxed text-text-secondary">
            {WORK_CONTENT.emptyDescription}
          </p>
        </div>

        <Button
          href={SITE_IDENTITY.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="md"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>View GitHub</span>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  )
}

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-t border-border-subtle bg-bg-primary py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <motion.div
          variants={revealGroup}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <motion.p
              variants={revealItem}
              className="font-mono text-xs font-medium tracking-wider text-accent-hover uppercase"
            >
              {WORK_CONTENT.eyebrow}
            </motion.p>
            <motion.h2
              id="work-title"
              variants={revealItem}
              className="mt-3 text-headline font-bold text-text-primary"
            >
              {WORK_CONTENT.headline}
            </motion.h2>
          </div>

          <motion.p
            variants={revealItem}
            className="max-w-[40ch] text-sm leading-relaxed text-text-secondary"
          >
            {WORK_CONTENT.subtitle}
          </motion.p>
        </motion.div>

        <div className="mt-10 lg:mt-12">
          {PROJECTS.length === 0 ? (
            <EmptyProjectsState />
          ) : (
            <motion.div
              variants={revealGroup}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  )
}
