// Draws voxels on a 2D canvas, with the same look as the CSS cubes of page.css (.vox): shaded
// opaque faces with an accent outline. One canvas stays smooth where hundreds of 3D elements do not.

// Position in grid units, rotation in radians, `hop` in px along the cube's own depth axis.
export type Voxel = { x: number; y: number; z: number; rx: number; ry: number; hop: number; opacity: number }
type Point = readonly [x: number, y: number, z: number]

const TILT_X = (-14 * Math.PI) / 180
const TILT_Y = (-12 * Math.PI) / 180
const PERSPECTIVE = 1400
// Space between two neighbouring cubes, outline included, in px.
const GAP = 3

const CORNERS: Point[] = [
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
]
// Corners of each face, clockwise seen from outside, and the share of accent mixed into it.
const FACES = [
  { corners: [0, 1, 2, 3], accent: 22 },
  { corners: [5, 4, 7, 6], accent: 22 },
  { corners: [4, 5, 1, 0], accent: 40 },
  { corners: [3, 2, 6, 7], accent: 8 },
  { corners: [4, 0, 3, 7], accent: 0 },
  { corners: [1, 5, 6, 2], accent: 0 },
]

export type VoxelPalette = { faces: string[]; outline: string }

// The design tokens, resolved by the browser to colours a canvas understands.
export function readVoxelPalette(canvas: HTMLCanvasElement): VoxelPalette {
  const resolve = (color: string) => {
    canvas.style.color = color
    return getComputedStyle(canvas).color
  }
  const faces = FACES.map(({ accent }) =>
    resolve(`color-mix(in oklab, var(--color-accent) ${accent}%, var(--color-paper-3))`),
  )
  const outline = resolve('color-mix(in oklab, var(--color-accent) 70%, var(--color-rule-2))')
  canvas.style.color = ''
  return { faces, outline }
}

// Same order as the CSS transform `rotateX(rx) rotateY(ry)`.
function rotate([x, y, z]: Point, rx: number, ry: number): Point {
  const x1 = x * Math.cos(ry) + z * Math.sin(ry)
  const z1 = z * Math.cos(ry) - x * Math.sin(ry)
  return [x1, y * Math.cos(rx) - z1 * Math.sin(rx), y * Math.sin(rx) + z1 * Math.cos(rx)]
}

export function drawVoxels(canvas: HTMLCanvasElement, voxels: Voxel[], pitch: number, palette: VoxelPalette) {
  const context = canvas.getContext('2d')
  if (!context) return
  const { clientWidth: width, clientHeight: height } = canvas
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  const pixelWidth = Math.round(width * ratio)
  const pixelHeight = Math.round(height * ratio)
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth
    canvas.height = pixelHeight
  }
  context.setTransform(ratio, 0, 0, ratio, (width / 2) * ratio, (height / 2) * ratio)
  context.clearRect(-width / 2, -height / 2, width, height)
  context.lineJoin = 'round'
  context.strokeStyle = palette.outline

  const half = (pitch - GAP) / 2
  const visible = voxels
    .filter((voxel) => voxel.opacity > 0.01)
    .map((voxel) => ({ voxel, centre: rotate([voxel.x * pitch, voxel.y * pitch, voxel.z * pitch], TILT_X, TILT_Y) }))
    .sort((a, b) => a.centre[2] - b.centre[2])

  for (const { voxel, centre } of visible) {
    const corners = CORNERS.map(([x, y, z]) => {
      const turned = rotate([x * half, y * half, z * half + voxel.hop], voxel.rx, voxel.ry)
      const [dx, dy, dz] = rotate(turned, TILT_X, TILT_Y)
      const scale = PERSPECTIVE / (PERSPECTIVE - centre[2] - dz)
      return [(centre[0] + dx) * scale, (centre[1] + dy) * scale] as const
    })
    context.globalAlpha = voxel.opacity
    FACES.forEach((face, i) => {
      const [a, b, c, d] = face.corners.map((k) => corners[k])
      // Turned away from the viewer: the cube's other faces cover it.
      if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) <= 0) return
      context.beginPath()
      context.moveTo(a[0], a[1])
      context.lineTo(b[0], b[1])
      context.lineTo(c[0], c[1])
      context.lineTo(d[0], d[1])
      context.closePath()
      context.fillStyle = palette.faces[i]
      context.fill()
      context.stroke()
    })
  }
}
