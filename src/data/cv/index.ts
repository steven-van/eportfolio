import type { Lang } from '../../i18n/lang'
import { en } from './en'
import { fr } from './fr'
import { education, experiences, interests, languages, profile, skills } from './shared'
import type { Cv, LocalizedCv } from './types'

const localized: Record<Lang, LocalizedCv> = { fr, en }

function buildCv(lang: Lang): Cv {
  const text = localized[lang]
  return {
    profile,
    skills: skills.map(({ id, items }) => ({
      id,
      items: items.map((item) => (typeof item === 'string' ? item : item[lang])),
    })),
    languages: languages.map((language) => ({ ...language, ...text.languages[language.id] })),
    interests: interests.map((id) => ({ id, label: text.interests[id] })),
    experiences: experiences.map((experience) => ({ ...experience, ...text.experiences[experience.id] })),
    education: education.map((degree) => ({ ...degree, ...text.education[degree.id] })),
  }
}

// Built once, so a component gets the same objects on every render.
const cvs: Record<Lang, Cv> = { fr: buildCv('fr'), en: buildCv('en') }

export const getCv = (lang: Lang) => cvs[lang]

export type { Education, InterestId, SkillGroup, SkillGroupId } from './types'
