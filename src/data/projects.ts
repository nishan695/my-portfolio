import type { Project, WorkContent } from '@/types'
import yuvoraTechImage from '@/assets/yuvora-tech.png'

export const WORK_CONTENT: WorkContent = {
  eyebrow: 'Projects',
  headline: 'Selected work.',
  subtitle:
    'Launched work and active products I am building.',
  emptyTitle: 'Projects are being added soon',
  emptyDescription:
    'I am currently finishing up the portfolio structure first—real projects, case studies, and live demos will be added here next.',
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'yuvora-tech',
    title: 'YUVORA TECH',
    description:
      'Company website for YUVORA TECH, built and deployed with a modern frontend stack—featuring responsive layouts, clear site structure, and user-facing content.',
    role: 'Founder & Frontend Lead',
    status: { label: 'Live', tone: 'live' },
    technologies: ['React', 'TypeScript', 'CSS', 'Vite'],
    websiteUrl: 'https://yuvoratech.com',
    image: yuvoraTechImage,
  },
  {
    id: 'yuvora-pos',
    title: 'YUVORA POS',
    description:
      'Mobile point-of-sale application built with React Native and Expo, featuring interfaces and workflows for sales, inventory, shop operations, mobile navigation, forms, and reusable UI.',
    role: 'Founder & Frontend Developer',
    technologies: ['React Native', 'Expo', 'JavaScript', 'Mobile UI'],
    visualType: 'mobile-pos',
  },
  {
    id: 'restaurant-management-system',
    title: 'Restaurant Management System',
    description:
      'React web application with interfaces for POS, billing, kitchen display, reservations, and QR ordering, supporting role-based workflows for Owner, Manager, Cashier, Waiter, and Kitchen Staff.',
    role: 'Frontend Developer',
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Role-Based UI'],
    visualType: 'restaurant-desktop',
  },
]
