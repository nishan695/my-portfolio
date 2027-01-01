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
  role: 'Founder & Frontend Developer at YUVORA TECH',
  location: 'Kathmandu, Nepal',
  timezone: 'Asia/Kathmandu',
  availability: 'Open to remote, part-time, freelance & contract roles',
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
    { label: 'Role', value: 'Founder & Frontend Developer' },
    { label: 'Company', value: 'YUVORA TECH' },
    { label: 'Education', value: 'BIT · Himalayan WhiteHouse' },
    { label: 'Focus', value: 'React, React Native & Product UI' },
  ],
}

export const ABOUT_CONTENT: AboutContent = {
  eyebrow: 'About',
  headline: 'Building digital products. Leading frontend. Shipping ideas.',
  lead: "I'm a BIT student and frontend-focused product builder who turns ideas into fast, responsive web and mobile interfaces.",
  paragraphs: [
    "I'm currently pursuing a Bachelor of Information Technology (BIT) at Himalayan WhiteHouse International College (Purbanchal University) and hold a Full-Stack Development Certificate from SkillShikshya. As Founder of YUVORA TECH, I contribute to product direction, planning, frontend implementation, team coordination, and client communication.",
    'My work centers on React, React Native, Expo, and JavaScript—building component-based UI, responsive layouts, role-based workflows, forms, and navigation. I am seeking junior frontend, React, or React Native roles as well as flexible remote, part-time, freelance, and contract opportunities.',
  ],
  facts: [
    {
      label: 'Experience & Leadership',
      value: 'Founder & Frontend Developer · YUVORA TECH',
      detail: 'Product direction, planning, frontend implementation, team coordination & client communication',
    },
    {
      label: 'Education',
      value: 'BIT — Currently Pursuing',
      detail: 'Himalayan WhiteHouse International College · Purbanchal University',
    },
    {
      label: 'Certification',
      value: 'Full-Stack Development Certificate',
      detail: 'SkillShikshya',
    },
    {
      label: 'Availability',
      value: 'Remote, Part-Time & Contract',
      detail: 'Junior Frontend, React & React Native roles · Based in Kathmandu, Nepal',
    },
  ],
  stack: [
    {
      category: 'Languages & Web',
      items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'React', 'Next.js', 'Tailwind CSS', 'Vite'],
    },
    {
      category: 'Mobile & Product Work',
      items: ['React Native', 'Expo', 'Component-Based UI', 'Responsive UI', 'Role-Based Interfaces', 'Forms & Navigation'],
    },
    {
      category: 'Integration & Tools',
      items: ['API Integration', 'REST APIs', 'Debugging', 'Git', 'GitHub', 'VS Code', 'Figma', 'Linux'],
    },
  ],
}

export const CONTACT_CONTENT: ContactContent = {
  eyebrow: 'Contact',
  headline: "Let's build something together.",
  description:
    'Whether you have a project in mind, want to collaborate, or just want to say hello, my inbox is open.',
}
