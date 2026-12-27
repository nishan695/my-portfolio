import type { Project, WorkContent } from '@/types'
import yuvoraTechImage from '@/assets/yuvora-tech.png'

export const WORK_CONTENT: WorkContent = {
  eyebrow: 'Projects',
  headline: 'Selected work.',
  subtitle:
    'Publicly launched work and products I have built.',
  emptyTitle: 'Projects are being added soon',
  emptyDescription:
    'I am currently finishing up the portfolio structure first—real projects, case studies, and live demos will be added here next.',
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'yuvora-tech',
    title: 'YUVORA TECH',
    description:
      'Company website for YUVORA TECH, built to present our software products, services, and digital presence.',
    role: 'Co-Founder & Frontend Lead',
    status: { label: 'Live', tone: 'live' },
    technologies: ['React', 'TypeScript', 'CSS', 'Vite'],
    websiteUrl: 'https://yuvoratech.com',
    image: yuvoraTechImage,
  },
]
