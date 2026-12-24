import type { Lang } from './lang'

const fr = {
  metaTitle: 'Steven Van — Développeur fullstack',
  metaDescription: 'Steven Van, développeur fullstack React, TypeScript et Node.js. Expérience, compétences et formation.',
  skipToContent: 'Aller au contenu',
  contactCopied: 'Copié',
  navHome: 'accueil',
  navSections: 'Sections',
  navExperience: 'Expériences',
  navEducation: 'Formation',
  navSkills: 'Compétences',
  navProfile: 'Profil',
  contact: 'Contacter',
  heroHeadline: "Steven VAN",
  heroLead: 'Ingénieur logiciel diplômé de l’EFREI Paris, plusieurs expériences en entreprise entre alternance, stage et prestation',
  heroLaptopMorph: 'Transformer l’ordinateur en balise de code',
  heroMail: 'Écrire un e-mail',
  headingExperience: 'Expériences professionnelles',
  headingSkills: 'Compétences techniques',
  headingEducation: 'Formation',
  headingProfile: 'Profil',
  profileLanguages: 'Langues',
  profileCertifications: 'Certifications',
  profileEngagement: 'Engagement',
  profileInterests: 'Centres d’intérêt',
  skillFrameworks: 'Frameworks',
  skillLanguages: 'Langages',
  skillTools: 'Outils, concepts',
  skillsClose: 'Fermer',
}

export type Ui = { [K in keyof typeof fr]: string }

const en = {
  metaTitle: 'Steven Van — Fullstack Developer',
  metaDescription: 'Steven Van, fullstack developer working with React, TypeScript and Node.js. Experience, skills and education.',
  skipToContent: 'Skip to content',
  contactCopied: 'Copied',
  navHome: 'home',
  navSections: 'Sections',
  navExperience: 'Experience',
  navEducation: 'Education',
  navSkills: 'Skills',
  navProfile: 'Profile',
  contact: 'Contact',
  heroHeadline: 'Steven VAN',
  heroLead: 'Software Engineer, EFREI Paris graduate, several professional experiences across apprenticeship, internship and consulting',
  heroLaptopMorph: 'Turn the laptop into a code tag',
  heroMail: 'Send an email',
  headingExperience: 'Professional experience',
  headingSkills: 'Technical skills',
  headingEducation: 'Education',
  headingProfile: 'Profile',
  profileLanguages: 'Languages',
  profileCertifications: 'Certifications',
  profileEngagement: 'Volunteering',
  profileInterests: 'Interests',
  skillFrameworks: 'Frameworks',
  skillLanguages: 'Languages',
  skillTools: 'Tools, concepts',
  skillsClose: 'Close',
} satisfies Ui

const ui: Record<Lang, Ui> = { fr, en }

export function getUi(lang: Lang): Ui {
  return ui[lang]
}
