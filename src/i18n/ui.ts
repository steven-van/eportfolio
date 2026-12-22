import type { Lang } from '../data/cv'

const ui = {
  fr: {
    metaTitle: 'Steven Van — Développeur fullstack',
    metaDescription: 'Steven Van, développeur fullstack React, TypeScript et Node.js. Expérience, compétences et formation.',
    skipToContent: 'Aller au contenu',
    contactCopied: 'Copié',
    navHome: 'accueil',
    contact: 'Contacter',
    heroHeadline: "Steven VAN",
    heroLead: 'Ingénieur logiciel diplômé de l’EFREI Paris, plusieurs expériences en entreprise entre alternance, stage et prestation.',
    heroLaptopMorph: 'Transformer l’ordinateur en balise de code',
    headingExperience: 'Expériences professionnelles',
    headingSkills: 'Compétences techniques',
    headingEducation: 'Formation',
    headingProfile: 'Profil',
    profileLanguages: 'Langues',
    profileCertifications: 'Certifications',
    profileEngagement: 'Engagement',
    profileSports: 'Sports',
    skillsClose: 'Fermer',
  },
  en: {
    metaTitle: 'Steven Van — Fullstack Developer',
    metaDescription: 'Steven Van, fullstack developer working with React, TypeScript and Node.js. Experience, skills and education.',
    skipToContent: 'Skip to content',
    contactCopied: 'Copied',
    navHome: 'home',
    contact: 'Contact',
    heroHeadline: 'Steven VAN',
    heroLead: 'Software Engineer, EFREI Paris graduate, several professional experiences across apprenticeship, internship and consulting.',
    heroLaptopMorph: 'Turn the laptop into a code tag',
    headingExperience: 'Professional experiences',
    headingSkills: 'Technical skills',
    headingEducation: 'Education',
    headingProfile: 'Profile',
    profileLanguages: 'Languages',
    profileCertifications: 'Certifications',
    profileEngagement: 'Volunteering',
    profileSports: 'Sports',
    skillsClose: 'Close',
  },
} as const satisfies Record<Lang, Record<string, string>>

export function getUi(lang: Lang) {
  return ui[lang]
}
