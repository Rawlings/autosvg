// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'half-mask-respirator': 'safety',
  'full-face-respirator': 'safety',
  'safety-clog': 'safety',
  'wellington-boot': 'safety',
  waders: 'safety',
  'bib-overalls': 'safety',
  coveralls: 'safety',
  'tool-vest': 'safety',
  'apron-leather': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'half-mask-respirator': (p) => [
    path(
      'M12 5C14 5 14.5 7 15.5 9.5S17.5 12 17.5 14C17.5 17.5 14.5 19.5 12 19.5S6.5 17.5 6.5 14C6.5 12 7.5 12 8.5 9.5S10 5 12 5Z',
    ),
    round(4.5, 15, 2, p),
    round(19.5, 15, 2, p),
    round(12, 14, 2, p),
    path('M8.8 8.5L3 5'),
    path('M15.2 8.5L21 5'),
  ],
  'full-face-respirator': (p) => [
    path('M5 10C5 5.5 8 2.5 12 2.5S19 5.5 19 10C19 16 15.5 19 12 19S5 16 5 10Z'),
    path('M7 9.5C7 7.5 9 6.5 12 6.5S17 7.5 17 9.5S15.5 13.5 12 13.5S7 11.5 7 9.5Z'),
    round(12, 18.5, 3, p),
    path('M5 9L2.5 8'),
    path('M19 9L21.5 8'),
  ],
  'safety-clog': (p) => [
    path('M3 15.5L3 6.5C4 10 6 11.5 9 11.5C11.5 11.5 11.5 7.5 14 7C18.5 7 21.5 11 21.5 15.5Z'),
    pline(
      [
        [3, 15.5],
        [3, 18],
        [21.5, 18],
        [21.5, 15.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M3 10.5L10.65 10.69'),
    dot(15.5, 10.5),
    dot(17.5, 12.5),
  ],
  'wellington-boot': () => [
    path('M5.5 3L13.5 3L13.5 14C13.5 15 19 16 19 19L19 21.5L5.5 21.5Z'),
    path('M5.5 6L13.5 6'),
    path('M5.5 18.5L19 18.5'),
  ],
  waders: () => [
    path(
      'M6.5 3.5L17.5 3.5L17.5 11L18.5 17.5L21 18.5L21 20.5L13.5 20.5L12 10.5L10.5 20.5L3 20.5L3 18.5L5.5 17.5L6.5 11Z',
    ),
    path('M6.5 7L17.5 7'),
    path('M5.73 16L11.2 16'),
    path('M12.8 16L18.27 16'),
  ],
  'bib-overalls': (p) => [
    poly(
      [
        [6, 12],
        [18, 12],
        [19, 21.5],
        [13.5, 21.5],
        [12, 17],
        [10.5, 21.5],
        [5, 21.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [8.5, 12],
        [8.5, 7],
        [15.5, 7],
        [15.5, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.79 7.29L7 2.5'),
    path('M15.21 7.29L17 2.5'),
    path('M10.5 9.5L13.5 9.5'),
  ],
  coveralls: () => [
    path(
      'M9 3L15 3L19.5 5L21.5 14L18 14L17 10L17 21.5L13.5 21.5L13.5 16L10.5 16L10.5 21.5L7 21.5L7 10L6 14L2.5 14L4.5 5Z',
    ),
    path('M9 3l3 4 3-4'),
    path('M12 7L12 13'),
    path('M7 13L17 13'),
  ],
  'tool-vest': (p) => [
    path('M8 3L5 4C5.5 7 5 9 3 10.5L3 21L21 21L21 10.5C19 9 18.5 7 19 4L16 3L12 10Z'),
    path('M12 10L12 21'),
    rect(5.5, 14, 4, 4, R(1, p, 2)),
    rect(14.5, 14, 4, 4, R(1, p, 2)),
  ],
  'apron-leather': (p) => [
    path('M8 8L16 8L16 10.5L19 12L19 21.5L5 21.5L5 12L8 10.5Z'),
    path('M8 8C8 1 16 1 16 8'),
    rect(8, 14.5, 8, 4, R(1, p, 2)),
    path('M12 14.5L12 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'half-mask-respirator': P(6, ['pop'], pop(ALL, [12, 12.25], 0.08)),
  'full-face-respirator': P(5, ['pop'], pop(ALL, [12, 12], 0.1)),
  'safety-clog': P(5, ['bounce'], lift(ALL, [12.25, 18], 1)),
  'wellington-boot': P(3, ['bounce'], lift(ALL, [12.25, 21.5], 1)),
  waders: P(4, ['sway'], swing(ALL, [12, 3.5], 6)),
  'bib-overalls': P(5, ['sway'], swing(ALL, [12, 2.5], 6)),
  coveralls: P(4, ['sway'], swing(ALL, [12, 3], 6)),
  'tool-vest': P(4, ['sway'], swing(ALL, [12, 3], 6)),
  'apron-leather': P(4, ['sway'], swing(ALL, [12, 2.75], 6)),
}
