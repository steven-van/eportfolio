// One unit square per cell of `bitmap` found in `kinds`, as the path of a single SVG shape.
export const pixelPath = (bitmap: string[], kinds: string) =>
  bitmap.flatMap((row, y) => [...row].map((cell, x) => (kinds.includes(cell) ? `M${x} ${y}h1v1h-1z` : ''))).join('')
