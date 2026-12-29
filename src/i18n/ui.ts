import type { Lang } from './lang'

const fr = {
  metaDescription: 'Steven Van, développeur fullstack React, TypeScript et Node.js. Expérience, compétences et formation.',
  skipToContent: 'Aller au contenu',
  contactCopied: 'Copié',
  navHome: 'accueil',
  contact: 'Contacter',
  heroHeadline: 'Steven VAN',
  heroLead: 'Ingénieur logiciel diplômé de l’EFREI Paris, plusieurs expériences en entreprise entre alternance, stage et prestation',
  heroLaptopMorph: 'Transformer l’ordinateur en balise de code',
  heroMail: 'Écrire un e-mail',
  headingExperience: 'Expériences',
  headingSkills: 'Compétences',
  headingEducation: 'Formation',
  headingProfile: 'Profil',
  profileLanguages: 'Langues',
  profileInterests: 'Centres d’intérêt',
  skillFrontend: 'Frontend',
  skillBackend: 'Backend',
  skillDatabase: 'Bases de données',
  skillTools: 'Outils et concepts',
  skillsClose: 'Fermer',
}

type Ui = { [K in keyof typeof fr]: string }

const en = {
  metaDescription: 'Steven Van, fullstack developer working with React, TypeScript and Node.js. Experience, skills and education.',
  skipToContent: 'Skip to content',
  contactCopied: 'Copied',
  navHome: 'home',
  contact: 'Contact',
  heroHeadline: 'Steven VAN',
  heroLead: 'Software Engineer, EFREI Paris graduate, several professional experiences across apprenticeship, internship and consulting',
  heroLaptopMorph: 'Turn the laptop into a code tag',
  heroMail: 'Send an email',
  headingExperience: 'Experience',
  headingSkills: 'Skills',
  headingEducation: 'Education',
  headingProfile: 'Profile',
  profileLanguages: 'Languages',
  profileInterests: 'Interests',
  skillFrontend: 'Frontend',
  skillBackend: 'Backend',
  skillDatabase: 'Database',
  skillTools: 'Tools and concepts',
  skillsClose: 'Close',
} satisfies Ui

const ui: Record<Lang, Ui> = { fr, en }

export function getUi(lang: Lang): Ui {
  return ui[lang]
}
