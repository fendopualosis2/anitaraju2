export interface SkillCategory {
  id: 'education' | 'content' | 'fashion'
  title: string
  subtitle: string
  accentHue: number
  skills: string[]
}

export interface WorkEntry {
  id: string
  period: string
  role: string
  organization: string
  description: string
  domain: 'education' | 'content' | 'fashion'
}

export interface EducationEntry {
  id: string
  degree: string
  institution: string
  year: string
}

export interface OrbitChapter {
  id: 'identity' | 'introduction' | 'skills' | 'work' | 'education'
  step: string
  label: string
  eyebrow: string
  title: string
  subtitle?: string
  summary: string
  highlights?: string[]
  targetSection?: 'skills' | 'work' | 'about'
}

export const ANITA_PROFILE = {
  fullName: 'Dandu Anita Raju',
  shortName: 'Anita',
  dateOfBirth: '11 August 1981',
  age: 45,
  currentStatus: 'Homemaker',
  phoneDisplay: '9492051917',
  phoneHref: 'tel:9492051917',
  email: 'anitaraju1108@gmail.com',
  emailHref: 'mailto:anitaraju1108@gmail.com',
  homeIntro:
    'An experienced professional with a diverse background spanning education, educational content creation, content analysis, fashion merchandising, and retail.',
  aboutBio:
    'Dandu Anita Raju is a versatile professional with experience across education, educational content creation, content analysis, fashion merchandising, and retail. Her professional journey includes teaching English to school students, developing educational notes aligned with the CBSE syllabus, working in content analysis, and gaining experience in fashion and retail merchandising.',
} as const

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'education',
    title: 'Education & Teaching',
    subtitle: 'Pedagogy & Classroom Clarity',
    accentHue: 345,
    skills: [
      'English Teaching',
      'Student Communication',
      'Classroom Instruction',
      'Educational Content',
    ],
  },
  {
    id: 'content',
    title: 'Content & Analysis',
    subtitle: 'Curriculum & Structured Research',
    accentHue: 35,
    skills: [
      'Content Creation',
      'Notes Making',
      'CBSE Syllabus Content',
      'Content Analysis',
      'Research',
    ],
  },
  {
    id: 'fashion',
    title: 'Fashion & Merchandising',
    subtitle: 'Garment Coordination & Retail',
    accentHue: 295,
    skills: [
      'Fashion Merchandising',
      'Garment Merchandising',
      'Retail Merchandising',
      'Product Presentation',
      'Fashion Design Knowledge',
    ],
  },
]

export const WORK_EXPERIENCE: WorkEntry[] = [
  {
    id: 'tejasvi',
    period: '2022–2023',
    role: 'English Teacher — 6th / 7th STD',
    organization: 'Tejasvi Vidyaranya',
    description:
      "English teacher for 6th and 7th standard students, focused on classroom instruction, communication, and supporting students' understanding of English.",
    domain: 'education',
  },
  {
    id: 'crambuddy',
    period: '2014',
    role: 'Educational Content / Notes Making',
    organization: 'Crambuddy — Remote',
    description:
      'Worked remotely on notes making and educational content based on the CBSE syllabus.',
    domain: 'content',
  },
  {
    id: 'apex',
    period: '2006–2007',
    role: 'Content Analyst',
    organization: 'Apex International',
    description:
      'Worked in content analysis and professional content-related activities.',
    domain: 'content',
  },
  {
    id: 'namaste-garments',
    period: '2004–2006',
    role: 'Garment Merchandiser',
    organization: 'Namaste Garments, Bangalore',
    description:
      'Worked in garment merchandising and related coordination activities within the fashion industry.',
    domain: 'fashion',
  },
  {
    id: 'kempfort',
    period: '2004',
    role: 'Merchandiser',
    organization: 'Kempfort Shopping Mall, Bangalore',
    description:
      'Worked in a retail environment with experience in merchandising and product presentation.',
    domain: 'fashion',
  },
]

export const EDUCATION_HISTORY: EducationEntry[] = [
  {
    id: 'ba',
    degree: 'Bachelor of Arts — BA',
    institution: 'Bangalore University',
    year: '2005',
  },
  {
    id: 'fashion-designing',
    degree: 'Fashion Designing',
    institution: 'JD Institute of Fashion Technology, Bangalore',
    year: '2003',
  },
]

export const ORBIT_CHAPTERS: OrbitChapter[] = [
  {
    id: 'identity',
    step: '01',
    label: 'Portrait',
    eyebrow: 'Personal Portrait',
    title: 'Dandu Anita Raju',
    subtitle: 'Age 45 · Homemaker',
    summary: 'Born 11 August 1981 · An interactive 3D journey through her life and career.',
  },
  {
    id: 'introduction',
    step: '02',
    label: 'Overview',
    eyebrow: 'Professional Introduction',
    title: 'Multidisciplinary Journey',
    subtitle: 'Education · Content · Fashion',
    summary:
      'An experienced professional with a diverse background spanning education, educational content creation, content analysis, fashion merchandising, and retail.',
    targetSection: 'about',
  },
  {
    id: 'skills',
    step: '03',
    label: 'Skills',
    eyebrow: 'Core Competencies',
    title: 'Three Pillars of Craft',
    subtitle: 'Teaching · Analysis · Merchandising',
    summary:
      'Spanning English classroom instruction, CBSE syllabus notes making and research, and garment and retail product presentation.',
    highlights: [
      'Education & Teaching',
      'Content & Analysis',
      'Fashion & Merchandising',
    ],
    targetSection: 'skills',
  },
  {
    id: 'work',
    step: '04',
    label: 'Experience',
    eyebrow: 'Career Timeline',
    title: '2004 — 2023',
    subtitle: 'Five Distinct Chapters',
    summary:
      'From Kempfort Shopping Mall and Namaste Garments in Bangalore to Apex International, Crambuddy, and teaching English at Tejasvi Vidyaranya.',
    highlights: [
      '2022–2023 · Tejasvi Vidyaranya',
      '2014 · Crambuddy (Remote)',
      '2006–2007 · Apex International',
      '2004–2006 · Namaste Garments',
      '2004 · Kempfort Shopping Mall',
    ],
    targetSection: 'work',
  },
  {
    id: 'education',
    step: '05',
    label: 'Education',
    eyebrow: 'Academic Foundation',
    title: 'Arts & Fashion Design',
    subtitle: 'Bangalore, 2003 & 2005',
    summary:
      'Bachelor of Arts (BA) from Bangalore University (2005) and Fashion Designing from JD Institute of Fashion Technology, Bangalore (2003).',
    highlights: [
      '2005 · BA — Bangalore University',
      '2003 · Fashion Designing — JD Institute of Fashion Technology',
    ],
    targetSection: 'about',
  },
]
