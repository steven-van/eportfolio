// 5x7 pixel font for the voxel sculptures (Experience word, hero </>): 1 = voxel. Glyphs have their own width.
// Two extra rows above the cap height hold accents (only É needs one).
const CAP_ROWS = 7
const ACCENT_ROWS = 2
export const WORD_ROWS = CAP_ROWS + ACCENT_ROWS
const LETTER_GAP = 1
const SPACE_WIDTH = 3

const GLYPHS: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  É: ['00010', '00000', '11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  "'": ['1', '1', '0', '0', '0', '0', '0'],
  '<': ['0001', '0010', '0100', '1000', '0100', '0010', '0001'],
  '/': ['001', '001', '010', '010', '010', '100', '100'],
  '>': ['1000', '0100', '0010', '0001', '0010', '0100', '1000'],
}

type VoxelCell = { x: number; y: number }
type VoxelWord = { cells: VoxelCell[]; width: number }

// Lays a word out on the voxel grid, centered on the origin, in grid units.
// Cells are ordered column by column so voxels flow left to right between words.
export function layoutVoxelWord(text: string): VoxelWord {
  const cells: VoxelCell[] = []
  let col = 0
  for (const char of text.toUpperCase()) {
    const glyph = GLYPHS[char]
    if (!glyph) {
      col += SPACE_WIDTH + LETTER_GAP
      continue
    }
    const top = WORD_ROWS - glyph.length
    glyph.forEach((row, r) => {
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '1') cells.push({ x: col + c, y: top + r })
      }
    })
    col += glyph[0].length + LETTER_GAP
  }
  const width = Math.max(0, col - LETTER_GAP)
  const centered = cells
    .map(({ x, y }) => ({ x: x - (width - 1) / 2, y: y - (WORD_ROWS - 1) / 2 }))
    .sort((a, b) => a.x - b.x || a.y - b.y)
  return { cells: centered, width }
}
