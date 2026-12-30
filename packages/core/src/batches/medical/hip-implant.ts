// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hip-implant': 'medical',
  'knee-implant': 'medical',
  'bone-screw': 'medical',
  'bone-plate': 'medical',
  'intramedullary-rod': 'medical',
  'cast-saw': 'medical',
  'leg-cast': 'medical',
  'arm-sling': 'medical',
  'wrist-splint': 'medical',
  'finger-splint': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'hip-implant': (p) => [
    round(8, 6, 3.5, p),
    path('M10.5 8.5L13 11'),
    path(
      'M11.5 12.5L15.5 8.5C16.5 7.5 18 7.5 19 8.5S20 11 19 12C17 14 16 16 15.5 18L14.8 20.5C14.3 22 12.6 21.5 12.8 20C13.1 17.5 13 15 11.5 12.5Z',
    ),
  ],
  'knee-implant': (p) => [
    path('M6 3L18 3L18 8C18 11.5 16 13 14.5 13C13 13 13 11.5 12 11.5S11 13 9.5 13C8 13 6 11.5 6 8Z'),
    rect(5, 15.5, 14, 3, R(1, p, 1.5)),
    path('M10 18.5L11 21.5L13 21.5L14 18.5'),
  ],
  'bone-screw': (p) => [
    rect(8, 2.5, 8, 3.5, R(1, p, 1.75)),
    pline(
      [
        [10, 6],
        [10, 18],
        [12, 21.5],
        [14, 18],
        [14, 6],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M8 10.5L16 8.5'),
    path('M8 14L16 12'),
    path('M8 17.5L16 15.5'),
  ],
  'bone-plate': (p) => [
    poly(
      [
        [16.6, 2.45],
        [21.55, 7.4],
        [7.4, 21.55],
        [2.45, 16.6],
      ],
      [3.5, 3.5, 3.5, 3.5],
      p,
    ),
    round(16.5, 7.5, 1.5, p),
    round(12, 12, 1.5, p),
    round(7.5, 16.5, 1.5, p),
  ],
  'intramedullary-rod': () => [
    path(
      'M8 2.5C6 2.5 4.5 4.5 6 6.3C7.5 8 8.5 8.5 8.5 10L8.5 14C8.5 15.5 7.5 16 6 17.7C4.5 19.5 6 21.5 8 21.5C9.5 21.5 10.5 20.5 12 20.5S14.5 21.5 16 21.5C18 21.5 19.5 19.5 18 17.7C16.5 16 15.5 15.5 15.5 14L15.5 10C15.5 8.5 16.5 8 18 6.3C19.5 4.5 18 2.5 16 2.5C14.5 2.5 13.5 3.5 12 3.5S9.5 2.5 8 2.5Z',
    ),
    path('M12 6.5L12 17.5'),
    path('M10 8.5L14 8.5'),
    path('M10 15.5L14 15.5'),
  ],
  'cast-saw': (p) => [
    poly(
      [
        [8.86, 8.98],
        [18.69, 2.1],
        [22.42, 7.43],
        [12.59, 14.31],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M11 12L8 15'),
    round(7, 16.5, 4, p),
    dot(7, 16.5),
    path('M2.5 9.5C3 8 4 7 5.5 6.5'),
  ],
  'leg-cast': () => [
    path('M5.5 2.5L12.5 2.5L12.5 14.5L17 17C19 18 19 21.5 16 21.5L8 21.5C6.5 21.5 5.5 20.5 5.5 19Z'),
    path('M5.5 6L12.5 6'),
    path('M14.5 17L13 21.5'),
    path('M7.5 11.5C8.5 9.5 9 12.5 10 11'),
  ],
  'arm-sling': (p) => [
    round(11.5, 5.5, 3, p),
    path('M4.5 21.5L4.5 14C4.5 11 7.5 9 11.5 9S18.5 11 18.5 14L18.5 21.5'),
    path('M8.5 9.5L18.5 14.5'),
    path('M18.5 14.5C17.5 18 15.5 19 12.5 19L4.5 19'),
    path('M4.5 14.5L13 14.5'),
  ],
  'wrist-splint': (p) => [
    path('M8.5 13L8.5 10L5.5 9C4 8 5 6 6.5 6.5L8.5 7.5L8.5 4.5C8.5 2 17.5 2 17.5 4.5L17.5 13'),
    rect(7, 13, 12, 8.5, R(2, p, 4.25)),
    path('M7 16L19 16'),
    path('M7 18.8L19 18.8'),
    path('M11.5 2.73L11.5 6.5'),
    path('M14.5 2.73L14.5 6.5'),
  ],
  'finger-splint': (p) => [
    path('M9 21.5L9 5.5C9 1.5 15 1.5 15 5.5L15 21.5'),
    rect(6.5, 8, 11, 3, R(1, p, 1.5)),
    rect(6.5, 15, 11, 3, R(1, p, 1.5)),
    path('M9 21.5L15 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hip-implant': P(3, ['press'], press([0, 1, 2], [12.13, 21.41], 1)),
  'knee-implant': P(3, ['press'], lift(0, [12, 8], 1)),
  'bone-screw': P(5, ['turn'], press(ALL, [12, 20.98], 1)),
  'bone-plate': P(4, ['press'], pop([1, 2, 3], [12, 12], 0.2)),
  'intramedullary-rod': P(4, ['press'], lift(1, [12, 12], 1.5)),
  'cast-saw': P(5, ['buzz'], swing([2, 3], [7, 16.5], 15), rattle(0, [15.64, 8.21], 0.8)),
  'leg-cast': P(4, ['lift'], lift(ALL, [11.95, 2.5], 1)),
  'arm-sling': P(5, ['swing'], swing([3, 4], [8.5, 9.5], 6)),
  'wrist-splint': P(6, ['nod'], swing(ALL, [12.5, 21], 6)),
  'finger-splint': P(4, ['nod'], swing(ALL, [12, 21], 6)),
}
