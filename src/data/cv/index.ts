import type { Lang } from '../../i18n/lang'
import { en } from './en'
import { fr } from './fr'
import { certifications, education, experiences, profile, skills } from './shared'
import type { Cv, LocalizedCv } from './types'

const localized: Record<Lang, LocalizedCv> = { fr, en }

export function getCv(lang: Lang): Cv {
  const text = localized[lang]
  return {
    profile,
    certifications,
    skills,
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

export type {
  Cv,
  Education,
  EducationId,
  Experience,
  ExperienceId,
  SkillGroup,
  SkillGroupId,
} from './types'
