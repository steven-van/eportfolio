import type { Lang } from '../data/cv'

const ui = {
  fr: {
    navHome: 'accueil',
    contact: 'Contacter',
    heroHeadline: "Steven VAN",
    heroLead: 'Diplômé de l’EFREI Paris (2025), quatre expériences en entreprise entre alternance, stage et prestation.',
    wellRole: 'poste',
    wellCompany: 'entreprise',
    wellContract: 'contrat',
    wellSince: 'depuis',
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
    heroLead: 'EFREI Paris graduate (2025), four professional experiences across apprenticeship, internship and consulting.',
    wellRole: 'role',
    wellCompany: 'company',
    wellContract: 'contract',
    wellSince: 'since',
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
