import { useMemo } from 'react'
import { layoutVoxelWord } from '../components/voxelFont'
import { useVoxelMorph } from './useVoxelMorph'

// One voxel layout per word, morphing in place: the pool holds enough voxels for the longest word.
export function useVoxelWord(words: string[]) {
  const { layouts, poolSize, maxWidth } = useMemo(() => {
    const words3d = words.map(layoutVoxelWord)
    return {
      layouts: words3d.map((w) => w.cells),
      poolSize: Math.max(0, ...words3d.map((w) => w.cells.length)),
      maxWidth: Math.max(0, ...words3d.map((w) => w.width)),
    }
  }, [words])
  const { sceneRef, onStep } = useVoxelMorph<HTMLDivElement>(layouts)
  return { sceneRef, onStep, poolSize, maxWidth }
}
