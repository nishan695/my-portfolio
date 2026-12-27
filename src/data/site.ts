import type {
  AboutContent,
  ContactContent,
  HeroContent,
  NavItem,
  SiteIdentity,
} from '@/types'

export const SITE_IDENTITY: SiteIdentity = {
  name: 'Nishan Singh',
  handle: 'NISHAN.',
  role: 'Co-Founder & Frontend Lead at YUVORA TECH',
  location: 'Kathmandu, Nepal',
  timezone: 'Asia/Kathmandu',
  availability: 'Open to opportunities & collaborations',
  email: 'hello.nishansingh@gmail.com',
  phone: '9767446287',
  whatsappUrl: 'https://wa.me/9779767446287',
  githubUrl: 'https://github.com/nishan695',
  linkedinUrl: 'https://www.linkedin.com/in/nishan-singh-22aaa7391/',
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Projects', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const HERO_CONTENT: HeroContent = {
  eyebrow: 'Co-Founder at YUVORA TECH · Software Developer',
  headline: 'Building clean software and dynamic interfaces.',
  subtitle:
    "I'm Nishan Singh — a 20-year-old developer, 3rd-semester BIT student, and co-founder at YUVORA TECH, where I lead frontend engineering across web and mobile products.",
  primaryCta: {
    label: 'View Projects',
    href: '#work',
  },
  secondaryCta: {
    label: 'Get in Touch',
    href: '#contact',
  },
  snapshot: [
    { label: 'Role', value: 'Co-Founder & Frontend Lead' },
    { label: 'Company', value: 'YUVORA TECH' },
    { label: 'Education', value: 'BIT (3rd Sem) · WhiteHouse International College' },
    { label: 'Focus', value: 'Full-Stack, React Native & Dynamic UI' },
  ],
}

export const ABOUT_CONTENT: AboutContent = {
  eyebrow: 'About',
  headline: 'Building digital products. Leading frontend. Shipping ideas.',
  lead: "I'm a 20-year-old software developer who enjoys turning ideas into fast, responsive, and well-crafted digital products.",
  paragraphs: [
    "I'm currently a 3rd-semester Bachelor of Information Technology (BIT) student at WhiteHouse International College. Outside of classes, I co-founded YUVORA TECH, where I lead the frontend work—including building yuvoratech.com and leading frontend engineering on our ongoing products.",
    'My work spans full-stack web development, React Native mobile apps, and dynamic interface design—focusing on clean architecture, smooth interactions, and software that feels great to use.',
  ],
  facts: [
    {
      label: 'Current Role',
      value: 'Co-Founder & Frontend Lead · YUVORA TECH',
      detail: 'Built yuvoratech.com · leading frontend across active products',
    },
    {
      label: 'Education',
      value: 'BIT — 3rd Semester',
      detail: 'WhiteHouse International College · Purbanchal University',
    },
  ],
  stack: [
    {
      category: 'Frontend & Dynamic Design',
      items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Motion', 'Vite'],
    },
    {
      category: 'Mobile & Full-Stack',
      items: ['React Native', 'Expo', 'Node.js', 'REST APIs', 'Databases'],
    },
    {
      category: 'Tools & Workflow',
      items: ['Git', 'GitHub', 'Figma', 'Linux'],
    },
  ],
}

export const CONTACT_CONTENT: ContactContent = {
  eyebrow: 'Contact',
  headline: "Let's build something together.",
  description:
    'Whether you have a project in mind, want to collaborate, or just want to say hello, my inbox is open.',
}
