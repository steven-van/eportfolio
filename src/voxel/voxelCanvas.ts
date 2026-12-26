// Draws voxels on a 2D canvas: shaded opaque faces with an accent outline. One canvas stays smooth
// where hundreds of 3D elements do not.

const FACE_NAMES = ['front', 'back', 'top', 'bottom', 'left', 'right'] as const
export type VoxelFace = (typeof FACE_NAMES)[number]

// Position in grid units, rotation in radians, `hop` in px along the cube's own depth axis.
// `tint` (0 to 1) is how much of its material shows, and `covered` lists the faces not to draw.
export type Voxel = {
  x: number
  y: number
  z: number
  rx: number
  ry: number
  hop: number
  opacity: number
  tint: number
  material?: string
  covered?: readonly VoxelFace[]
}

// How the grid is seen: size of a cell in px, tilt of the scene in radians, distance of the viewer
// and vertical offset of the scene in px.
export type VoxelView = { pitch: number; tiltX: number; tiltY: number; perspective: number; offsetY?: number }

// A material repaints one face of the cube. Colours are any CSS colour.
export type VoxelMaterials = Record<string, { face: VoxelFace; fill: string; outline?: string }>
export type VoxelPalette = {
  faces: string[]
  outline: string
  materials: Record<string, { face: VoxelFace; fill: string; outline: string }>
}

type Point = readonly [x: number, y: number, z: number]
type Rotation = readonly [Point, Point, Point]

// Space between two neighbouring cubes, outline included, in px.
const GAP = 3

const CORNERS: Point[] = [
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
]
// Corners of each face, clockwise seen from outside, and the share of accent mixed into it.
const FACES: Record<VoxelFace, { corners: number[]; accent: number }> = {
  front: { corners: [0, 1, 2, 3], accent: 22 },
  back: { corners: [5, 4, 7, 6], accent: 22 },
  top: { corners: [4, 5, 1, 0], accent: 40 },
  bottom: { corners: [3, 2, 6, 7], accent: 8 },
  left: { corners: [4, 0, 3, 7], accent: 0 },
  right: { corners: [1, 5, 6, 2], accent: 0 },
}

// The design tokens, resolved by the browser to colours a canvas understands.
export function readVoxelPalette(canvas: HTMLCanvasElement, materials: VoxelMaterials = {}): VoxelPalette {
  const resolve = (color: string) => {
    canvas.style.color = color
    return getComputedStyle(canvas).color
  }
  const faces = FACE_NAMES.map((name) =>
    resolve(`color-mix(in oklab, var(--color-accent) ${FACES[name].accent}%, var(--color-paper-3))`),
  )
  const outline = resolve('color-mix(in oklab, var(--color-accent) 70%, var(--color-rule-2))')
  const resolved = Object.entries(materials).map(([name, material]) => [
    name,
    {
      face: material.face,
      fill: resolve(material.fill),
      outline: material.outline ? resolve(material.outline) : outline,
    },
  ])
  canvas.style.color = ''
  return { faces, outline, materials: Object.fromEntries(resolved) }
}

// Same order as the CSS transform `rotateX(rx) rotateY(ry)`.
function rotation(rx: number, ry: number): Rotation {
  const [sx, cx, sy, cy] = [Math.sin(rx), Math.cos(rx), Math.sin(ry), Math.cos(ry)]
  return [
    [cy, 0, sy],
    [sx * sy, cx, -sx * cy],
    [-cx * sy, sx, cx * cy],
  ]
}

const rotate = (rows: Rotation, [x, y, z]: Point): Point => [
  rows[0][0] * x + rows[0][1] * y + rows[0][2] * z,
  rows[1][0] * x + rows[1][1] * y + rows[1][2] * z,
  rows[2][0] * x + rows[2][1] * y + rows[2][2] * z,
]

function place({ x, y, z }: Voxel, { pitch, offsetY = 0 }: VoxelView, tilt: Rotation): Point {
  const [cx, cy, cz] = rotate(tilt, [x * pitch, y * pitch, z * pitch])
  return [cx, cy + offsetY, cz]
}

const project = ([x, y, z]: Point, perspective: number) => {
  const scale = perspective / (perspective - z)
  return [x * scale, y * scale] as const
}

// Where the middle of each voxel shows, in px from the middle of the canvas.
export function voxelCentres(voxels: Voxel[], view: VoxelView) {
  const tilt = rotation(view.tiltX, view.tiltY)
  return voxels.map((voxel) => project(place(voxel, view, tilt), view.perspective))
}

export function drawVoxels(canvas: HTMLCanvasElement, voxels: Voxel[], view: VoxelView, palette: VoxelPalette) {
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

  const { perspective } = view
  const half = (view.pitch - GAP) / 2
  const tilt = rotation(view.tiltX, view.tiltY)
  // Farthest from the viewer first, so the nearer cubes are drawn over the others.
  const visible = voxels
    .filter((voxel) => voxel.opacity > 0.01)
    .map((voxel) => {
      const centre = place(voxel, view, tilt)
      return { voxel, centre, distance: Math.hypot(centre[0], centre[1], perspective - centre[2]) }
    })
    .sort((a, b) => b.distance - a.distance)

  for (const { voxel, centre } of visible) {
    const turn = rotation(voxel.rx, voxel.ry)
    const corners = CORNERS.map(([x, y, z]) => {
      const [dx, dy, dz] = rotate(tilt, rotate(turn, [x * half, y * half, z * half + voxel.hop]))
      return project([centre[0] + dx, centre[1] + dy, centre[2] + dz], perspective)
    })
    const material = voxel.tint > 0 && voxel.material ? palette.materials[voxel.material] : undefined

    FACE_NAMES.forEach((name, i) => {
      if (voxel.covered?.includes(name)) return
      const [a, b, c, d] = FACES[name].corners.map((k) => corners[k])
      // Turned away from the viewer: the cube's other faces cover it.
      if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) <= 0) return
      context.beginPath()
      context.moveTo(a[0], a[1])
      context.lineTo(b[0], b[1])
      context.lineTo(c[0], c[1])
      context.lineTo(d[0], d[1])
      context.closePath()
      const paint = (fill: string, outline: string, alpha: number) => {
        context.globalAlpha = alpha
        context.fillStyle = fill
        context.strokeStyle = outline
        context.fill()
        context.stroke()
      }
      const painted = material?.face === name ? material : undefined
      if (!painted || voxel.tint < 1) paint(palette.faces[i], palette.outline, voxel.opacity)
      if (painted) paint(painted.fill, painted.outline, voxel.opacity * voxel.tint)
    })
  }
}
