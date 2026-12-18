import type { Lang } from '../data/cv'

const ui = {
  fr: {
    navHome: 'accueil',
    contact: 'Contacter',
    heroHeadline: "Steven VAN",
    heroLead: 'Ingénieur logiciel diplômé de l’EFREI Paris, plusieurs expériences en entreprise entre alternance, stage et prestation.',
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
    navHome: 'home',
    contact: 'Contact',
    heroHeadline: 'Steven VAN',
    heroLead: 'Software Engineer, EFREI Paris graduate, several professional experiences across apprenticeship, internship and consulting.',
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
