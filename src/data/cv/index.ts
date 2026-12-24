import type { Lang } from '../../i18n/lang'
import { en } from './en'
import { fr } from './fr'
import { certifications, education, experiences, profile, skills } from './shared'
import type { Cv, LocalizedCv } from './types'

const localized: Record<Lang, LocalizedCv> = { fr, en }

function buildCv(lang: Lang): Cv {
  const text = localized[lang]
  return {
    profile,
    certifications,
    skills: skills.map(({ id, items }) => ({
      id,
      items: items.map((item) => (typeof item === 'string' ? item : item[lang])),
    })),
    languages: text.languages,
    engagement: text.engagement,
    interests: text.interests,
    experiences: experiences.map(({ id, company, stack }) => ({
      ...text.experiences[id],
      id,
      company,
      stack,
    })),
    education: education.map(({ id, school, period }) => ({
      ...text.education[id],
      id,
      school,
      period,
    })),
  }
}

// Built once, so a component gets the same objects on every render.
const cvs: Record<Lang, Cv> = { fr: buildCv('fr'), en: buildCv('en') }

export const getCv = (lang: Lang) => cvs[lang]

export type {
  Cv,
  Education,
  EducationId,
  Experience,
  ExperienceId,
  SkillGroup,
  SkillGroupId,
} from './types'
