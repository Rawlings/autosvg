// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, rattle, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'table-saw': 'tools',
  'band-saw': 'tools',
  'scroll-saw': 'tools',
  'jigsaw-power-tool': 'tools',
  'reciprocating-saw': 'tools',
  'track-saw': 'tools',
  'wood-router': 'tools',
  'belt-sander': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'table-saw': (p) => [
    rect(2.5, 11, 19, 4, R(1, p, 2)),
    path('M7 11L6 7.5L8 8.5L8.5 5L10 7L12 4L12 6.5L15.5 5L14.5 7L18 7.5L16 8.5L17 11'),
    dot(12, 9),
    path('M5.5 15L4 21'),
    path('M18.5 15L20 21'),
  ],
  'band-saw': (p) => [
    poly(
      [
        [3.5, 2.5],
        [18, 2.5],
        [18, 8],
        [10.5, 8],
        [10.5, 16],
        [18, 16],
        [18, 21.5],
        [3.5, 21.5],
      ],
      [2, 2, 2, 2, 2, 2, 2, 2],
      p,
    ),
    path('M15.5 8L15.5 16'),
    path('M13 13L21.5 13'),
    dot(7, 5.5),
    dot(7, 18.5),
  ],
  'scroll-saw': (p) => [
    path('M3 17L3 10C3 6.5 6 4 10 4L21 4L21 8L10 8C8.5 8 7.5 9 7.5 10.5L7.5 17Z'),
    path('M18.5 8L18.5 13'),
    path('M13 13L21.5 13'),
    path('M18.5 13L18.5 17'),
    rect(2.5, 17, 19, 4, R(1, p, 2)),
  ],
  'jigsaw-power-tool': (p) => [
    path('M3 14L3 9.5C3 6 6 3.5 10 3.5L14 3.5C18 3.5 21 6.5 21 10.5L21 14Z'),
    rect(7, 7, 8, 3.5, R(1.75, p, 1.75)),
    path('M3 14L21 14'),
    path('M16 14L16 16L17.5 17.5L16 19L17.5 20.5L18.5 21.5L18.5 14'),
  ],
  'reciprocating-saw': (p) => [
    poly(
      [
        [7, 5.5],
        [13, 5.5],
        [15.5, 7.5],
        [15.5, 12.5],
        [7, 12.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 6.5L4.5 6.5C3.5 6.5 3 7 3 8L3 17.5C3 18.5 3.5 19 4.5 19L6.5 19C7.5 19 8 18.5 8 17.5L8 12.5'),
    path('M15.5 8.5L21.5 8.5L21.5 10L20 12L19 10.5L17.5 12L16.5 10.5L15.5 10.5'),
  ],
  'track-saw': (p) => [
    rect(2.5, 17, 19, 3.5, R(1, p, 1.75)),
    round(10.5, 11.5, 5.5, p),
    dot(10.5, 11.5),
    pline(
      [
        [13.5, 7],
        [18.5, 2.5],
        [21, 6],
        [15.77, 9.92],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M5 11.5L16 11.5'),
  ],
  'wood-router': (p) => [
    rect(9.5, 2.5, 5, 12, R(2, p, 2.5)),
    rect(3.5, 14.5, 17, 3, R(1, p, 1.5)),
    round(5, 9, 2.5, p),
    round(19, 9, 2.5, p),
    path('M5 11.5L5 14.5'),
    path('M19 11.5L19 14.5'),
    poly(
      [
        [10.5, 17.5],
        [13.5, 17.5],
        [13.5, 20],
        [12, 21.5],
        [10.5, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'belt-sander': (p) => [
    rect(2.5, 12.5, 19, 6.5, R(3.25, p, 3.25)),
    dot(6, 16),
    dot(18, 16),
    poly(
      [
        [4.5, 12.5],
        [6, 5.5],
        [13.5, 5.5],
        [16.5, 12.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M8.5 9L12 9'),
    path('M19 12.5L19 9.5'),
    round(19, 8, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'table-saw': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'band-saw': P(5, ['rattle'], on(1, [15.5, 12], wave(1, { n: 2, y: 1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8 }))),
  'scroll-saw': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'jigsaw-power-tool': P(4, ['rattle'], rattle(ALL, [12, 3.5], 0.8)),
  'reciprocating-saw': P(
    3,
    ['slide'],
    on(ALL, [12.25, 12.25], pulse(1, { t: 0, w: 0.6, x: 0.8 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
  'track-saw': P(
    5,
    ['slide'],
    on([1, 2, 3, 4], [12.62, 10.22], pulse(1, { t: 0, w: 0.6, x: 1.2 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
  'wood-router': P(7, ['rattle'], rattle(ALL, [12, 21.29], 0.8)),
  'belt-sander': P(
    7,
    ['slide'],
    on(ALL, [12, 12.25], pulse(1, { t: 0, w: 0.6, x: 1 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8 })),
  ),
}
