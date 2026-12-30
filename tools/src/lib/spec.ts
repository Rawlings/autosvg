// The compact way to write vectors: a few lines each, turned into the recipes and poses of a batch file. The model writes
// only what it decides (shapes, gesture, state); this fills in what follows from that and repairs what is mechanical:
// imports, shape counts, the radius setting, the half-unit grid, unclosed paths, loose ends and centring.
//
//   = stool home                      name and category
//   rect 5 4.5 14 3.5 r1.75           shapes, in order: rect circle dot line poly path, each may end in rot=DEG[@x,y]
//   path M7.5 8L6 19.5
//   motion wobble                     the gesture's name, then what moves
//   rattle all @bottom .8
//   state tipped                      optional: the lasting state, then what changes in it
//   turn all @bottomright 20
import { withShapes } from '@autosvg/checks/paper'
import { quickCheck } from '@autosvg/checks/quick'
import { dot, path, pline, poly, rect, round } from '@autosvg/core/kit'

type Point = [number, number]

const DEFAULTS = { r: 1, c: 0 }
/** Corner radius of a rect, line or poly that names none. */
const RADIUS = 1
const CENTRE_SLACK = 0.5

type Geometry =
  | { kind: 'rect'; x: number; y: number; w: number; h: number; r: number }
  | { kind: 'circle'; cx: number; cy: number; r: number }
  | { kind: 'dot'; x: number; y: number }
  | { kind: 'line' | 'poly'; points: Point[]; r: number }
  | { kind: 'path'; segments: Segment[]; raw: string | null }

interface Segment {
  command: 'M' | 'L' | 'C' | 'S' | 'Q' | 'T' | 'A' | 'Z'
  /** absolute numbers; for A: rx ry rotation large sweep x y */
  values: number[]
}

type Pivot =
  | Point
  | 'center'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'topleft'
  | 'topright'
  | 'bottomleft'
  | 'bottomright'
type Target = 'all' | number[]

type Move =
  | { kind: 'swing' | 'rattle' | 'flicker' | 'press' | 'lift' | 'pop'; at: Target; pivot: Pivot; amount: number | null }
  | { kind: 'stagger'; at: number[]; by: Point }
  | { kind: 'on'; at: Target; pivot: Pivot | null; beats: string }

type StateMove =
  | { kind: 'turn' | 'grow'; at: Target; pivot: Pivot; amount: number }
  | { kind: 'shift'; at: Target; by: Point }
  | { kind: 'hide'; at: Target }
  | { kind: 'add'; shape: Geometry }
  | { kind: 'on'; at: Target; pivot: Pivot | null; beats: string }

export interface Icon {
  name: string
  category: string
  shapes: Geometry[]
  motion: string
  moves: Move[]
  state: string | null
  stateMoves: StateMove[]
  simple: boolean
}

export interface Compiled {
  name: string
  category: string
  recipe: string
  pose: string
  uses: Set<string>
  /** shapes that probably do not follow the radius setting: paths mixing arcs and straight edges */
  fixed: number[]
}

const num = (v: number): number => Number(v.toFixed(2))
const half = (v: number): number => Math.round(v * 2) / 2

// ---------- reading ----------

const toNumber = (word: string | undefined, what: string): number => {
  const value = Number(word)
  if (word === undefined || word === '' || !Number.isFinite(value))
    throw new Error(`${what}: not a number: ${word ?? '(missing)'}`)
  return value
}

const toPoint = (word: string | undefined): Point => {
  const [x, y, more] = (word ?? '').split(',')
  if (more !== undefined) throw new Error(`not a point: ${word}`)
  return [toNumber(x, 'x'), toNumber(y, 'y')]
}

const PARAMS: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }

/** Path data as absolute commands (H and V become L), so it can be moved and turned exactly. */
export function parsePath(d: string): Segment[] {
  const out: Segment[] = []
  let i = 0
  let command = ''
  let at: Point = [0, 0]
  let start: Point = [0, 0]
  const skip = (): void => {
    while (/[\s,]/.test(d[i] ?? '')) i++
  }
  const read = (flag: boolean): number => {
    skip()
    const match = (flag ? /^[01]/ : /^[+-]?(\d*\.\d+|\d+\.?)(e[+-]?\d+)?/i).exec(d.slice(i))
    if (!match) throw new Error(`path: a number is missing near "${d.slice(Math.max(0, i - 8), i + 8)}"`)
    i += match[0].length
    return Number(match[0])
  }
  skip()
  while (i < d.length) {
    const letter = d[i] ?? ''
    if (/[a-z]/i.test(letter)) {
      command = letter
      i++
    } else if (command === 'M') command = 'L'
    else if (command === 'm') command = 'l'
    const upper = command.toUpperCase()
    const count = PARAMS[upper]
    if (count === undefined) throw new Error(`path: unknown command ${command}`)
    const relative = command !== upper
    const [ox, oy] = relative ? at : [0, 0]
    if (upper === 'Z') {
      out.push({ command: 'Z', values: [] })
      at = start
    } else {
      const v = Array.from({ length: count }, (_, k) => read(upper === 'A' && (k === 3 || k === 4)))
      let values: number[]
      if (upper === 'H') values = [(v[0] ?? 0) + ox, at[1]]
      else if (upper === 'V') values = [at[0], (v[0] ?? 0) + oy]
      else if (upper === 'A') values = [...v.slice(0, 5), (v[5] ?? 0) + ox, (v[6] ?? 0) + oy]
      else values = v.map((n, k) => n + (k % 2 === 0 ? ox : oy))
      at = [values.at(-2) ?? 0, values.at(-1) ?? 0]
      const kind = upper === 'H' || upper === 'V' ? 'L' : (upper as Segment['command'])
      if (kind === 'M') start = at
      out.push({ command: kind, values })
    }
    skip()
  }
  if (out[0]?.command !== 'M') throw new Error('path: must start with M')
  return out
}

const writePath = (segments: Segment[]): string =>
  segments.map((s) => `${s.command}${s.values.map((v) => num(v)).join(' ')}`).join('')

const rotatePoint = ([x, y]: Point, deg: number, [cx, cy]: Point): Point => {
  const a = (deg * Math.PI) / 180
  const [dx, dy] = [x - cx, y - cy]
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)]
}

/** Apply a point transform to a shape. `turn` is the rotation it contains, which arcs need to know. */
function mapShape(shape: Geometry, map: (p: Point) => Point, turn = 0): Geometry {
  switch (shape.kind) {
    case 'rect': {
      const [x, y] = map([shape.x, shape.y])
      return { ...shape, x, y }
    }
    case 'circle': {
      const [cx, cy] = map([shape.cx, shape.cy])
      return { ...shape, cx, cy }
    }
    case 'dot': {
      const [x, y] = map([shape.x, shape.y])
      return { ...shape, x, y }
    }
    case 'line':
    case 'poly':
      return { ...shape, points: shape.points.map(map) }
    case 'path':
      return {
        kind: 'path',
        raw: null,
        segments: shape.segments.map((s) => {
          if (s.command === 'A') {
            const [rx = 0, ry = 0, rotation = 0, large = 0, sweep = 0, x = 0, y = 0] = s.values
            return { command: s.command, values: [rx, ry, rotation + turn, large, sweep, ...map([x, y])] }
          }
          const values: number[] = []
          for (let k = 0; k + 1 < s.values.length; k += 2) values.push(...map([s.values[k] ?? 0, s.values[k + 1] ?? 0]))
          return { command: s.command, values }
        }),
      }
  }
}

const shapeMarkup = (shape: Geometry): string => {
  switch (shape.kind) {
    case 'rect':
      return rect(num(shape.x), num(shape.y), num(shape.w), num(shape.h), Math.min(shape.r, shape.w / 2, shape.h / 2))
    case 'circle':
      return round(shape.cx, shape.cy, shape.r, DEFAULTS)
    case 'dot':
      return dot(num(shape.x), num(shape.y))
    case 'line':
    case 'poly': {
      const points = shape.points.map(([x, y]): Point => [num(x), num(y)])
      const radii = points.map((_, i) => (shape.kind === 'line' && (i === 0 || i === points.length - 1) ? 0 : shape.r))
      return (shape.kind === 'line' ? pline : poly)(points, radii, DEFAULTS)
    }
    case 'path':
      return path(shape.raw ?? writePath(shape.segments))
  }
}

const boundsOf = (shapes: Geometry[]): { x: number; y: number; w: number; h: number } =>
  withShapes(shapes.map(shapeMarkup).join('\n'), (loaded) => {
    const box = loaded.map((s) => s.item.bounds).reduce((a, b) => a.unite(b))
    return { x: box.x, y: box.y, w: box.width, h: box.height }
  })

function parseShape(line: string): Geometry {
  const turned = /\s+rot=(-?[\d.]+)(?:@(\S+))?\s*$/.exec(line)
  const body = turned ? line.slice(0, turned.index) : line
  // only line and poly write points as x,y; the others take plain numbers, with or without commas
  const [kind = ''] = body.trim().split(/\s+/, 1)
  const words = body
    .trim()
    .slice(kind.length)
    .trim()
    .split(kind === 'line' || kind === 'poly' ? /\s+/ : /[\s,]+/)
  const radius = words.at(-1)?.startsWith('r') ? toNumber(words.pop()?.slice(1), 'radius') : RADIUS
  let shape: Geometry
  if (kind === 'rect') {
    const [x, y, w, h] = [0, 1, 2, 3].map((k) => half(toNumber(words[k], 'rect x y w h')))
    shape = { kind, x: x ?? 0, y: y ?? 0, w: w ?? 0, h: h ?? 0, r: radius }
  } else if (kind === 'circle') {
    const [cx, cy, r] = [0, 1, 2].map((k) => half(toNumber(words[k], 'circle cx cy r')))
    shape = { kind, cx: cx ?? 0, cy: cy ?? 0, r: r ?? 0 }
  } else if (kind === 'dot') {
    shape = { kind, x: half(toNumber(words[0], 'dot x')), y: half(toNumber(words[1], 'dot y')) }
  } else if (kind === 'line' || kind === 'poly') {
    const points = words.map(toPoint)
    if (points.length < (kind === 'line' ? 2 : 3)) throw new Error(`${kind}: too few points`)
    shape = { kind, points, r: radius }
  } else if (kind === 'path') {
    const d = body.trim().slice(4).trim()
    const segments = parsePath(d)
    const [first] = segments
    const last = segments.at(-1)
    const closes =
      segments.length > 2 &&
      last !== undefined &&
      last.command !== 'Z' &&
      Math.hypot(
        (last.values.at(-2) ?? 0) - (first?.values[0] ?? 0),
        (last.values.at(-1) ?? 0) - (first?.values[1] ?? 0),
      ) < 0.05
    if (closes) segments.push({ command: 'Z', values: [] })
    const exact = !(closes || /\.\d{3}/.test(d) || /['\\]/.test(d))
    shape = { kind, segments, raw: exact ? d : null }
  } else throw new Error(`unknown shape: ${kind}`)

  if (!turned) return shape
  const deg = toNumber(turned[1], 'rot')
  const box = boundsOf([shape])
  const pivot: Point = turned[2] ? toPoint(turned[2]) : [box.x + box.w / 2, box.y + box.h / 2]
  // a turned rect is no longer a rect: it becomes a polygon, which still follows the radius setting
  if (shape.kind === 'rect') {
    const { x, y, w, h } = shape
    shape = {
      kind: 'poly',
      r: shape.r,
      points: [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ],
    }
  }
  return mapShape(shape, (p) => rotatePoint(p, deg, pivot), deg)
}

const PIVOTS = new Set(['center', 'top', 'bottom', 'left', 'right', 'topleft', 'topright', 'bottomleft', 'bottomright'])

const toPivot = (word: string): Pivot => {
  const value = word.slice(1)
  if (PIVOTS.has(value)) return value as Pivot
  return toPoint(value)
}

const toTarget = (word: string | undefined): Target => {
  if (word === 'all') return 'all'
  if (!/^\d+(,\d+)*$/.test(word ?? '')) throw new Error(`which shapes? "all", 2 or 0,1, not: ${word ?? '(missing)'}`)
  return (word ?? '').split(',').map(Number)
}

/** The words after a verb: the target, an optional @pivot, and the rest. */
function split(line: string): { verb: string; at: Target; pivot: Pivot | null; rest: string[] } {
  const [verb = '', target, ...rest] = line.trim().split(/\s+/)
  const pivot = rest[0]?.startsWith('@') ? toPivot(rest.shift() ?? '@center') : null
  return { verb, at: toTarget(target), pivot, rest }
}

/** Beats written out by hand, such as `pulse(1,{w:.5,r:-20}) wave(1,{n:2,r:3})`. Nothing but those calls is let through. */
function beats(words: string[]): string {
  const text = words.join(' ')
  const calls = text.match(/(ramp|pulse|wave)\(\s*[1-4]\s*(,\s*\{[\w\s:,.-]*\}\s*)?\)/g)
  if (!calls || calls.join('').replace(/\s/g, '') !== text.replace(/[\s;]|,(?=\s*(ramp|pulse|wave)\()/g, ''))
    throw new Error(`beats: expected ramp/pulse/wave calls, got: ${text}`)
  return calls.join(', ')
}

const amount = (word: string | undefined): number | null => (word === undefined ? null : toNumber(word, 'amount'))

function parseMove(line: string): Move {
  const { verb, at, pivot, rest } = split(line)
  if (verb === 'on') return { kind: 'on', at, pivot, beats: beats(rest) }
  if (verb === 'stagger') {
    if (at === 'all') throw new Error('stagger: list the shapes, as 0,1,2')
    return { kind: 'stagger', at, by: rest[0] ? toPoint(rest[0]) : [0, -0.9] }
  }
  if (
    verb === 'swing' ||
    verb === 'rattle' ||
    verb === 'flicker' ||
    verb === 'press' ||
    verb === 'lift' ||
    verb === 'pop'
  )
    return { kind: verb, at, pivot: pivot ?? 'center', amount: amount(rest[0]) }
  throw new Error(`unknown motion verb: ${verb}`)
}

function parseStateMove(line: string): StateMove {
  if (/^add\s/.test(line)) return { kind: 'add', shape: parseShape(line.replace(/^add\s+/, '')) }
  const { verb, at, pivot, rest } = split(line)
  if (verb === 'on') return { kind: 'on', at, pivot, beats: beats(rest) }
  if (verb === 'turn' || verb === 'grow')
    return { kind: verb, at, pivot: pivot ?? 'center', amount: toNumber(rest[0], verb) }
  if (verb === 'shift') return { kind: verb, at, by: toPoint(rest[0]) }
  if (verb === 'hide') return { kind: verb, at }
  throw new Error(`unknown state verb: ${verb}`)
}

const SHAPE = /^(rect|circle|dot|line|poly|path)\s/

/** Split a spec into one block of lines per icon, keyed by name; `- name` lines ask for an icon to be dropped. */
export function blocks(spec: string): { icons: Map<string, string>; drop: string[]; stray: string[] } {
  const icons = new Map<string, string>()
  const drop: string[] = []
  const stray: string[] = []
  let name: string | null = null
  for (const line of spec.split('\n').map((l) => l.trim())) {
    if (!line || line.startsWith('#')) continue
    const head = /^=\s*([a-z0-9-]+)\b/.exec(line)
    const gone = /^-\s*([a-z0-9-]+)$/.exec(line)
    if (head?.[1]) {
      name = head[1]
      icons.set(name, line)
    } else if (gone?.[1]) {
      drop.push(gone[1])
      name = null
    } else if (name) icons.set(name, `${icons.get(name)}\n${line}`)
    else stray.push(line)
  }
  return { icons, drop, stray }
}

export function parseIcon(block: string): Icon {
  const [head = '', ...lines] = block.split('\n')
  const [, name, category] = /^=\s*([a-z0-9-]+)\s+([a-z-]+)$/.exec(head) ?? []
  if (!(name && category)) throw new Error(`first line must be "= name category", got: ${head}`)
  const icon: Icon = { name, category, shapes: [], motion: '', moves: [], state: null, stateMoves: [], simple: false }
  for (const line of lines) {
    const label = /^(motion|state)\s+([\w -]+)$/.exec(line)
    try {
      if (label?.[1] === 'motion') icon.motion = label[2] ?? ''
      else if (label?.[1] === 'state') icon.state = label[2] ?? ''
      else if (line === 'simple') icon.simple = true
      else if (icon.state !== null) icon.stateMoves.push(parseStateMove(line))
      else if (icon.motion) icon.moves.push(parseMove(line))
      else if (SHAPE.test(line)) icon.shapes.push(parseShape(line))
      else throw new Error('expected a shape, or "motion <name>" before the moves')
    } catch (error) {
      throw new Error(`"${line}": ${error instanceof Error ? error.message : String(error)}`)
    }
  }
  if (icon.shapes.length === 0) throw new Error('no shapes')
  if (icon.moves.length === 0) throw new Error('no motion: add "motion <name>" and what moves')
  if (icon.state !== null && icon.stateMoves.length === 0) throw new Error('the state changes nothing')
  const used = [...icon.moves, ...icon.stateMoves].flatMap((m) => ('at' in m && m.at !== 'all' ? m.at : []))
  const missing = used.find((i) => i >= icon.shapes.length)
  if (missing !== undefined)
    throw new Error(`there is no shape ${missing}: the shapes are 0 to ${icon.shapes.length - 1}`)
  return icon
}

// ---------- repairing ----------

/** Move an end that stops just short of another stroke onto it. */
function joinEnds(icon: Icon): Icon {
  const loose = quickCheck(icon.shapes.map(shapeMarkup).join('\n'), icon.name).flatMap((finding) => {
    const match = /an end at ([\d.-]+), ([\d.-]+) stops [\d.]+px short of ([\d.-]+), ([\d.-]+)/.exec(finding.message)
    if (!match) return []
    const [, x, y, tx, ty] = match.map(Number)
    return [{ from: [x, y] as Point, to: [tx, ty] as Point }]
  })
  if (loose.length === 0) return icon
  // `beside` is the other end of the same stretch: a level or upright stroke stays so
  const fix = (p: Point, beside: Point): Point => {
    const to = loose.find((l) => Math.hypot(l.from[0] - p[0], l.from[1] - p[1]) < 0.02)?.to
    if (!to) return p
    if (Math.abs(p[1] - beside[1]) < 0.01) return [to[0], p[1]]
    if (Math.abs(p[0] - beside[0]) < 0.01) return [p[0], to[1]]
    return to
  }
  const shapes = icon.shapes.map((shape): Geometry => {
    if (shape.kind === 'line') {
      const last = shape.points.length - 1
      const points = shape.points.map((p, i) =>
        i === 0 || i === last ? fix(p, shape.points[i === 0 ? 1 : last - 1] ?? p) : p,
      )
      return { ...shape, points }
    }
    if (shape.kind !== 'path') return shape
    const segments = shape.segments.map((s, i): Segment => {
      const ends = i === 0 || i === shape.segments.length - 1 || shape.segments[i + 1]?.command === 'M'
      if (!ends || s.command === 'Z') return s
      const end: Point = [s.values.at(-2) ?? 0, s.values.at(-1) ?? 0]
      const other = shape.segments[i === 0 ? 1 : i - 1]?.values
      const moved = fix(end, other ? [other.at(-2) ?? 0, other.at(-1) ?? 0] : end)
      return moved === end ? s : { ...s, values: [...s.values.slice(0, -2), ...moved] }
    })
    const changed = segments.some((s, i) => s !== shape.segments[i])
    return changed ? { kind: 'path', segments, raw: null } : shape
  })
  return { ...icon, shapes }
}

/** Shift the whole drawing, pivots and all, so its ink sits in the middle. */
function centre(icon: Icon): Icon {
  const box = boundsOf(icon.shapes)
  const dx = half(12 - (box.x + box.w / 2))
  const dy = half(12 - (box.y + box.h / 2))
  if (Math.abs(12 - (box.x + box.w / 2)) <= CENTRE_SLACK && Math.abs(12 - (box.y + box.h / 2)) <= CENTRE_SLACK)
    return icon
  const map = ([x, y]: Point): Point => [x + dx, y + dy]
  const pivot = <P extends Pivot | null>(p: P): P | Point => (Array.isArray(p) ? map(p) : p)
  return {
    ...icon,
    shapes: icon.shapes.map((s) => mapShape(s, map)),
    moves: icon.moves.map((m) => ('pivot' in m ? ({ ...m, pivot: pivot(m.pivot) } as Move) : m)),
    stateMoves: icon.stateMoves.map((m) => {
      if (m.kind === 'add') return { ...m, shape: mapShape(m.shape, map) }
      return 'pivot' in m ? ({ ...m, pivot: pivot(m.pivot) } as StateMove) : m
    }),
  }
}

// ---------- writing ----------

const point = ([x, y]: Point): string => `[${num(x)}, ${num(y)}]`
const quoted = (text: string): string => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`

function recipeCode(shape: Geometry, uses: Set<string>): string {
  switch (shape.kind) {
    case 'rect': {
      uses.add('rect')
      const cap = num(Math.min(shape.w, shape.h) / 2)
      if (shape.r === 0) return `rect(${shape.x}, ${shape.y}, ${shape.w}, ${shape.h}, 0)`
      uses.add('R').add('p')
      return `rect(${shape.x}, ${shape.y}, ${shape.w}, ${shape.h}, R(${num(Math.min(shape.r, cap))}, p, ${cap}))`
    }
    case 'circle':
      uses.add('round').add('p')
      return `round(${shape.cx}, ${shape.cy}, ${shape.r}, p)`
    case 'dot':
      uses.add('dot')
      return `dot(${num(shape.x)}, ${num(shape.y)})`
    case 'line':
    case 'poly': {
      const last = shape.points.length - 1
      const radii = shape.points.map((_, i) => (shape.kind === 'line' && (i === 0 || i === last) ? 0 : shape.r))
      if (radii.every((r) => r === 0)) {
        uses.add('path')
        const d = shape.points.map(([x, y], i) => `${i ? 'L' : 'M'}${num(x)} ${num(y)}`).join('')
        return `path('${d}${shape.kind === 'poly' ? 'Z' : ''}')`
      }
      const helper = shape.kind === 'line' ? 'pline' : 'poly'
      uses.add(helper).add('p')
      return `${helper}([${shape.points.map(point).join(', ')}], [${radii.join(', ')}], p)`
    }
    case 'path':
      uses.add('path')
      return `path(${quoted(shape.raw ?? writePath(shape.segments))})`
  }
}

function pivotOf(pivot: Pivot, at: Target, shapes: Geometry[]): string {
  if (Array.isArray(pivot)) return point(pivot)
  const box = boundsOf(at === 'all' ? shapes : shapes.filter((_, i) => at.includes(i)))
  const x = pivot.endsWith('left') ? box.x : pivot.endsWith('right') ? box.x + box.w : box.x + box.w / 2
  const y = pivot.startsWith('top') ? box.y : pivot.startsWith('bottom') ? box.y + box.h : box.y + box.h / 2
  return point([x, y])
}

const target = (at: Target, uses: Set<string>): string => {
  if (at === 'all') {
    uses.add('ALL')
    return 'ALL'
  }
  return at.length === 1 ? String(at[0]) : `[${at.join(', ')}]`
}

const noteBeats = (text: string, uses: Set<string>): void => {
  for (const name of ['ramp', 'pulse', 'wave']) if (text.includes(`${name}(`)) uses.add(name)
}

function moveCode(move: Move, shapes: Geometry[], uses: Set<string>): string {
  if (move.kind === 'stagger') {
    uses.add('stagger')
    return `...stagger([${move.at.join(', ')}], { x: ${move.by[0]}, y: ${move.by[1]} })`
  }
  if (move.kind === 'on') {
    uses.add('on')
    noteBeats(move.beats, uses)
    const pivot = move.pivot === null ? '' : `${pivotOf(move.pivot, move.at, shapes)}, `
    return `on(${target(move.at, uses)}, ${pivot}${move.beats})`
  }
  uses.add(move.kind)
  const extra = move.amount === null || move.kind === 'flicker' ? '' : `, ${move.amount}`
  return `${move.kind}(${target(move.at, uses)}, ${pivotOf(move.pivot, move.at, shapes)}${extra})`
}

function stateCode(move: Exclude<StateMove, { kind: 'add' }>, shapes: Geometry[], uses: Set<string>): string {
  uses.add('on')
  const at = target(move.at, uses)
  if (move.kind === 'on') {
    noteBeats(move.beats, uses)
    const pivot = move.pivot === null ? '' : `${pivotOf(move.pivot, move.at, shapes)}, `
    return `on(${at}, ${pivot}${move.beats})`
  }
  uses.add('ramp')
  if (move.kind === 'shift') return `on(${at}, ramp(2, { x: ${move.by[0]}, y: ${move.by[1]} }))`
  if (move.kind === 'hide') return `on(${at}, ramp(2, { a: -1 }))`
  const pivot = pivotOf(move.pivot, move.at, shapes)
  return `on(${at}, ${pivot}, ramp(2, { ${move.kind === 'turn' ? 'r' : 's'}: ${move.amount} }))`
}

function accessoryCode(shape: Geometry): string {
  if (shape.kind === 'circle') return `{ circle: [${shape.cx}, ${shape.cy}, ${shape.r}] }`
  if (shape.kind === 'dot') return `{ circle: [${num(shape.x)}, ${num(shape.y)}, 0.5] }`
  if (shape.kind === 'rect') return `{ rect: [${shape.x}, ${shape.y}, ${shape.w}, ${shape.h}, ${shape.r}] }`
  return quoted(/\sd="([^"]*)"/.exec(shapeMarkup(shape))?.[1] ?? '')
}

export function compile(block: string): Compiled {
  const icon = centre(joinEnds(parseIcon(block)))
  const uses = new Set<string>(['P'])
  const shapes = icon.shapes.map((shape) => recipeCode(shape, uses))
  const recipe = `(${uses.has('p') ? 'p' : ''}) => [${shapes.join(', ')}]`
  const parts = icon.moves.map((m) => moveCode(m, icon.shapes, uses))
  const added: string[] = []
  for (const move of icon.stateMoves) {
    if (move.kind === 'add') added.push(accessoryCode(move.shape))
    else parts.push(stateCode(move, icon.shapes, uses))
  }
  const labels = [icon.motion, ...(icon.state === null ? [] : [icon.state])].map(quoted)
  let pose = `P(${icon.shapes.length}, [${labels.join(', ')}], ${parts.join(', ')})`
  if (icon.state !== null) {
    uses.add('withStates')
    const name = quoted(icon.state.trim().replace(/\s+/g, '-'))
    pose = `withStates(${pose}, [${name}]${added.length ? `, [${added.join(', ')}]` : ''})`
  }
  if (icon.simple) {
    uses.add('simple')
    pose = `simple(${pose})`
  }
  const fixed = icon.shapes.flatMap((shape, i) => {
    if (shape.kind !== 'path') return []
    const has = (command: Segment['command']): boolean => shape.segments.some((s) => s.command === command)
    return has('A') && (has('L') || has('Z')) ? [i] : []
  })
  return { name: icon.name, category: icon.category, recipe, pose, uses, fixed }
}

const FROM_POSES = [
  'ALL',
  'P',
  'flicker',
  'lift',
  'on',
  'pop',
  'press',
  'pulse',
  'ramp',
  'rattle',
  'simple',
  'stagger',
  'swing',
  'wave',
  'withStates',
]
const FROM_KIT = ['dot', 'path', 'pline', 'poly', 'R', 'rect', 'round']

/** The batch file for these compiled icons, importing only what they use. */
export function batchSource(icons: Compiled[]): string {
  const uses = new Set(icons.flatMap((i) => [...i.uses]))
  const from = (names: string[]): string[] => names.filter((n) => uses.has(n))
  const entries = (value: (i: Compiled) => string): string =>
    icons.map((i) => `  ${quoted(i.name)}: ${value(i)},`).join('\n')
  return `// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ${[...from(FROM_POSES), 'type PoseSpec'].join(', ')} } from '../../poses/dsl.ts'
import { ${[...from(FROM_KIT), 'type Recipe'].join(', ')} } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
${entries((i) => quoted(i.category))}
}

export const recipes: Record<string, Recipe> = {
${entries((i) => i.recipe)}
}

export const poses: Record<string, PoseSpec> = {
${entries((i) => i.pose)}
}
`
}
