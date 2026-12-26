import type { Lang } from '../../i18n/lang'
import type { EducationId, ExperienceId, InterestId, LanguageId, SkillGroupId } from './types'

export const profile = {
  name: 'Steven Van',
  email: 'steven-van@outlook.fr',
  linkedin: 'https://linkedin.com/in/van-steven',
  github: 'https://github.com/steven-van',
}

export const experiences: { id: ExperienceId; company: string; stack: string[] }[] = [
  {
    id: 'loreal',
    company: "L'Oréal",
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'TanStack', 'Python', 'FastAPI', 'MongoDB', 'Git'],
  },
  {
    id: 'easyvista',
    company: 'EasyVista',
    stack: ['React', 'TypeScript', 'JavaScript', 'AngularJS', 'PHP', 'AG Grid', 'Bootstrap', 'SCSS', 'Storybook', 'Git'],
  },
  {
    id: 'waldata',
    company: 'Waldata',
    stack: ['JavaScript', 'Node.js', 'HTML/CSS', 'ASP.NET', 'C#', 'Cypress'],
  },
  {
    id: 'beyowi',
    company: 'Beyowi',
    stack: ['Svelte', 'JavaScript', 'HTML/CSS', 'TailwindCSS', 'GSAP', 'Figma', 'Cypress'],
  },
]

// An item is written once, unless its name differs between languages.
export const skills: { id: SkillGroupId; items: (string | Record<Lang, string>)[] }[] = [
  { id: 'frameworks', items: ['React', 'Svelte', 'Vue', 'Node.js', 'Express', 'Socket.io', 'Flask', 'FastAPI', 'TailwindCSS', 'Bootstrap', 'Cypress'] },
  { id: 'languages', items: ['HTML/CSS', 'JavaScript', 'TypeScript', 'Python', 'PHP', 'C#', 'Java'] },
  { id: 'tools', items: ['SQL', 'NoSQL', 'ORM', 'Git', 'Docker', 'UML', 'MVC', 'Scrum', 'Atomic Design', { fr: 'API REST', en: 'REST API' }] },
]

export const education: { id: EducationId; school: string; period: string }[] = [
  { id: 'efrei', school: 'EFREI Paris – Panthéon-Assas Université', period: '2022 – 2025' },
  { id: 'iut', school: 'IUT de Paris – Rives de Seine – Université Paris Cité', period: '2019 – 2021' },
  { id: 'bac', school: 'Lycée Le Corbusier', period: '2016 – 2019' },
]

export const languages: { id: LanguageId; greeting: string; certifications: string[] }[] = [
  { id: 'french', greeting: 'Bonjour', certifications: [] },
  { id: 'english', greeting: 'Hello', certifications: ['TOEIC 915/990', 'TOEFL-ITP 577/677'] },
  { id: 'japanese', greeting: 'こんにちは', certifications: [] },
]

export const interests: InterestId[] = ['taekwondo', 'climbing', 'running', 'gym', 'languages']
