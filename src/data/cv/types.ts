export type ExperienceId = 'loreal' | 'easyvista' | 'waldata' | 'beyowi'
export type EducationId = 'efrei' | 'iut' | 'bac'
export type SkillGroupId = 'frameworks' | 'languages' | 'tools'

export type Experience = {
  id: ExperienceId
  title: string
  company: string
  contract: string
  period: string
  points: string[]
  stack: string[]
}

// `tag` is the short label printed on the education staircase slab.
export type Education = {
  id: EducationId
  degree: string
  school: string
  period: string
  tag: string
}

export type SkillGroup = { id: SkillGroupId; items: string[] }

export type Cv = {
  profile: {
    name: string
    email: string
    linkedin: string
    github: string
  }
  experiences: Experience[]
  skills: SkillGroup[]
  education: Education[]
  languages: { label: string; detail: string }[]
  certifications: string[]
  engagement: string
  interests: string[]
}

// The translated part of the CV. Shared facts (profile, companies, stacks,
// schools, periods, skills) live in shared.ts and are merged back in index.ts.
export type LocalizedCv = {
  experiences: Record<ExperienceId, { title: string; contract: string; period: string; points: string[] }>
  education: Record<EducationId, { degree: string; tag: string }>
  languages: { label: string; detail: string }[]
  engagement: string
  interests: string[]
}
