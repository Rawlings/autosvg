// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'a-frame-house': 'buildings',
  'stilt-house': 'buildings',
  'adobe-house': 'buildings',
  'thatched-cottage': 'buildings',
  'courtyard-house': 'buildings',
  mansion: 'buildings',
  'apartment-block': 'buildings',
  'tower-block': 'buildings',
  'office-tower': 'buildings',
  'twisted-tower': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'a-frame-house': () => [
    path('M3 21L12 3L21 21Z'),
    path('M15.5 10V4.5h2.5V15'),
    path('M10 21v-4.5h4V21'),
    path('M8 11L16 11'),
    path('M3 21L21 21'),
  ],
  'stilt-house': (p) => [
    poly(
      [
        [3, 9],
        [12, 3],
        [21, 9],
      ],
      [1, 1, 1],
      p,
    ),
    path('M6.5 9v6M17.5 9v6'),
    path('M3 15L21 15'),
    path('M6 15v6M12 15v6M18 15v6'),
    path('M10.5 15v-3.5h3V15'),
  ],
  'adobe-house': (p) => [
    poly(
      [
        [3, 20.5],
        [3, 11],
        [21, 11],
        [21, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.5 11V5.5h9V11'),
    path('M16.5 11V3.5M19.5 11V3.5M16.5 5.5h3M16.5 8.5h3'),
    path('M10.5 20.5v-4.5h3v4.5'),
    dot(6, 14),
    dot(9, 14),
    dot(15, 14),
    dot(18, 14),
  ],
  'thatched-cottage': () => [
    path(
      'M2.5 12C5 6 8 4.5 12 4.5S19 6 21.5 12C19.9 13.3 18.3 13.3 16.75 12C15.25 13.3 13.55 13.3 12 12C10.5 13.3 8.8 13.3 7.25 12C5.75 13.3 4.05 13.3 2.5 12Z',
    ),
    path('M4.5 13v7.5h15V13'),
    path('M10.5 20.5v-4h3v4'),
    path('M7 16L7 17.5'),
    path('M17 16L17 17.5'),
  ],
  'courtyard-house': (p) => [
    path('M2.5 20L2.5 8L6 4.5L9.5 8L9.5 20Z'),
    path('M14.5 20L14.5 8L18 4.5L21.5 8L21.5 20Z'),
    path('M9.5 15.5L14.5 15.5'),
    round(12, 10, 2.5, p),
    path('M12 12.5L12 15.5'),
  ],
  mansion: (p) => [
    poly(
      [
        [2.5, 9],
        [6, 5],
        [18, 5],
        [21.5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4 9v12h16V9'),
    path('M8 13L12 10.5L16 13Z'),
    path('M9.5 13v8M14.5 13v8'),
    path('M6.5 12v2M6.5 17v2M17.5 12v2M17.5 17v2'),
    path('M7 5V3M17 5V3'),
  ],
  'apartment-block': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M7 8.5V10h3.5V8.5M13.5 8.5V10H17V8.5M7 13.5V15h3.5v-1.5M13.5 13.5V15H17v-1.5'),
    path('M10.5 21v-2.5h3V21'),
  ],
  'tower-block': (p) => [
    rect(6, 4.5, 12, 16.5, R(1, p, 6)),
    path('M9 8h1.5M13.5 8H15M9 11.5h1.5M13.5 11.5H15M9 15h1.5M13.5 15H15'),
    path('M12 4.5L12 2.5'),
    path('M10.5 21v-2.5h3V21'),
    path('M3 21L21 21'),
  ],
  'office-tower': () => [
    path('M4 21V4.5c0-1 .5-1.5 1.5-1.5h7c1 0 1.5.5 1.5 1.5V21'),
    path('M14 10h4.5c1 0 1.5.5 1.5 1.5V21'),
    path('M7.5 6.5v11M10.5 6.5v11'),
    path('M17 13.5v4'),
    path('M2.5 21L21.5 21'),
  ],
  'twisted-tower': () => [
    path('M7 21C5.5 15 10.5 10 8 3.5h7c2.5 6.5-2 11.5 2 17.5z'),
    path('M6.9 16.65L15.44 12.44M7.87 12.44L15.8 8.13'),
    path('M3 21L21 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'a-frame-house': P(5, ['settle'], lift(1, [16.75, 15], 1)),
  'stilt-house': P(5, ['perch'], lift([0, 1, 2, 4], [12, 15], 0.9)),
  'adobe-house': P(8, ['climb'], pop(2, [18, 11], 0.1)),
  'thatched-cottage': P(5, ['snug'], press(0, [12, 4.5], 1)),
  'courtyard-house': P(5, ['breeze'], swing([3, 4], [12, 15.5], 8)),
  mansion: P(6, ['welcome'], pop(2, [12, 13], 0.2)),
  'apartment-block': P(3, ['lights'], pop(1, [12, 11.75], 0.1)),
  'tower-block': P(5, ['signal'], lift(2, [12, 4.5], 0.9)),
  'office-tower': P(5, ['rise'], lift(2, [9, 17.5], 1)),
  'twisted-tower': P(3, ['twist'], swing([0, 1], [12, 21], 4)),
}
