import { describe, expect, it } from 'vitest'
import { layoutVoxelWord } from '../../components/voxelFont'
import { getCv } from '.'

const fr = getCv('fr')
const en = getCv('en')

const toolsOf = (cv: typeof fr) => cv.skills.find((group) => group.id === 'tools')?.items

describe('getCv', () => {
  it('returns the same object every time, so components can memoize on it', () => {
    expect(getCv('fr')).toBe(fr)
    expect(getCv('en')).toBe(en)
  })

  it('merges the shared facts with the translated text', () => {
    expect(fr.experiences[0]).toMatchObject({ company: "L'Oréal", title: 'Développeur fullstack' })
    expect(en.experiences[0]).toMatchObject({ company: "L'Oréal", title: 'Fullstack developer' })
  })

  it('translates the skills whose name differs between languages', () => {
    expect(toolsOf(fr)).toContain('API REST')
    expect(toolsOf(en)).toContain('REST API')
    expect(toolsOf(en)).not.toContain('API REST')
  })

  it('has as many entries in both languages', () => {
    const shape = (cv: typeof fr) => ({
      points: cv.experiences.map((experience) => [experience.id, experience.points.length]),
      languages: cv.languages.length,
      interests: cv.interests.length,
    })
    expect(shape(en)).toEqual(shape(fr))
  })

  it('only names companies the voxel font can draw', () => {
    const letters = fr.experiences.flatMap(({ company }) => [...company.replaceAll(' ', '')])
    const missing = letters.filter((letter) => layoutVoxelWord(letter).cells.length === 0)
    expect(missing).toEqual([])
  })
})
