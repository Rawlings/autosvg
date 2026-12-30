// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse, rattle, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'orbital-sander': 'tools',
  'disc-sander': 'tools',
  'wood-lathe': 'tools',
  'lathe-gouge': 'tools',
  'brace-and-bit': 'tools',
  gimlet: 'tools',
  bradawl: 'tools',
  'auger-bit': 'tools',
  'spade-drill-bit': 'tools',
  'forstner-bit': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'orbital-sander': (p) => [
    path('M5.5 13C5 9 7 7.5 9 7.5L14 7.5C17 7.5 19 9.5 18.5 13Z'),
    path('M9 7.5C7 2 16 2 14 7.5'),
    rect(3, 13, 18, 3.5, R(1, p, 1.75)),
    path('M5 19C8.5 21 15.5 21 19 19'),
    path('M16 18.5L19 19L18.5 21'),
  ],
  'disc-sander': (p) => [
    path('M4.5 13.5C4.5 7.5 8 3 12 3S19.5 7.5 19.5 13.5'),
    round(12, 9, 1.5, p),
    rect(2.5, 13.5, 19, 3, R(1, p, 1.5)),
    poly(
      [
        [7, 16.5],
        [17, 16.5],
        [18.5, 21],
        [5.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'wood-lathe': (p) => [
    rect(2.5, 16.5, 19, 3, R(1, p, 1.5)),
    rect(2.5, 5.5, 5, 11, R(1, p, 2.5)),
    rect(17.5, 8.5, 4, 8, R(1, p, 2)),
    path(
      'M7.5 9.5C9.5 9.5 9.5 8 11 8S12.5 9.5 14 9.5S15.5 9 17.5 9L17.5 12C15.5 12 15.5 11.5 14 11.5S12.5 13 11 13S9.5 11.5 7.5 11.5Z',
    ),
  ],
  'lathe-gouge': (p) => [
    path('M11.09 10.3L16.74 4.43C18.86 2.31 21.69 5.14 19.57 7.26L13.7 12.91'),
    path('M17.8 6.2L14.97 9.03'),
    poly(
      [
        [11.09, 10.09],
        [13.91, 12.91],
        [12.15, 14.68],
        [9.32, 11.85],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [8.61, 11.15],
        [12.85, 15.39],
        [6.49, 21.75],
        [2.25, 17.51],
      ],
      [3, 3, 3, 3],
      p,
    ),
  ],
  'brace-and-bit': (p) => [
    path('M6 5.5C6 2.3 13 2.3 13 5.5Z'),
    pline(
      [
        [9.5, 5.5],
        [9.5, 7.5],
        [16, 7.5],
        [16, 9.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(14, 9.5, 4, 5.5, R(1.5, p, 2)),
    pline(
      [
        [16, 15],
        [16, 17],
        [9.5, 17],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9.5 15L9.5 21'),
    rect(8, 19, 3, 2, R(0.5, p, 1)),
  ],
  gimlet: (p) => [
    rect(4.5, 3.5, 15, 4.5, R(2.25, p, 2.25)),
    path('M12 8L12 12.5'),
    poly(
      [
        [9.5, 12.5],
        [14.5, 12.5],
        [12, 22.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M10 14.5L13.53 16.38'),
    path('M10.88 18.03L12.89 18.97'),
  ],
  bradawl: (p) => [
    path('M17.3 3.87L20.13 6.7C20.49 10.59 16.95 13.41 12.71 14.12L9.88 11.29C10.59 7.05 13.41 3.51 17.3 3.87Z'),
    poly(
      [
        [9.88, 11.29],
        [12.71, 14.12],
        [10.94, 15.89],
        [8.11, 13.06],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.53 14.47L3.87 20.13'),
    path('M16.6 7.4L13.41 10.59'),
  ],
  'auger-bit': (p) => [
    rect(10, 2.5, 4, 5, R(1, p, 2)),
    path('M10.55 7.39C10.5 9.5 15 9.5 15 12S9 14 9 16.5C9 18 10.5 18.5 12 19'),
    path('M13.45 7.39C13.5 9.5 9 9.5 9 12S15 14 15 16.5C15 18 13.5 18.5 12 19'),
    path('M12 19L12 21.5'),
  ],
  'spade-drill-bit': (p) => [
    poly(
      [
        [10.5, 2.5],
        [13.5, 2.5],
        [13.5, 10.5],
        [18, 12.5],
        [18, 20],
        [16, 17.5],
        [13.5, 17.5],
        [12, 21.5],
        [10.5, 17.5],
        [8, 17.5],
        [6, 20],
        [6, 12.5],
        [10.5, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10.5 6L13.5 6'),
  ],
  'forstner-bit': (p) => [
    rect(10, 2.5, 4, 8.5, R(0.5, p, 2)),
    poly(
      [
        [4.5, 11],
        [19.5, 11],
        [19.5, 20],
        [16.5, 17.5],
        [13.5, 17.5],
        [12, 21.5],
        [10.5, 17.5],
        [7.5, 17.5],
        [4.5, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 11L9.5 14.5'),
    path('M16 11L14.5 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'orbital-sander': P(5, ['rattle'], rattle([0, 1, 2], [12, 9.94], 0.8)),
  'disc-sander': P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'wood-lathe': P(4, ['swing'], on(3, [12.5, 10.5], wave(1, { n: 2, y: 0.8 }), pulse(1, { t: 0.5, w: 0.5, s: 0.06 }))),
  'lathe-gouge': P(
    4,
    ['slide'],
    on(ALL, [11.91, 12.09], pulse(1, { t: 0, w: 0.6, x: 0.8, y: -0.8 }), pulse(1, { t: 0.5, w: 0.5, x: -0.8, y: 0.8 })),
  ),
  'brace-and-bit': P(
    6,
    ['swing'],
    on([1, 2, 3], [9.5, 11.25], pulse(1, { t: 0, w: 0.6, h: -0.5 }), pulse(1, { t: 0.5, w: 0.5, h: 0.1 })),
  ),
  gimlet: P(
    5,
    ['swing'],
    on(ALL, [12, 12.23], pulse(1, { t: 0, w: 0.6, h: -0.3 }), pulse(1, { t: 0.5, w: 0.5, h: 0.1 })),
  ),
  bradawl: P(4, ['press'], press(ALL, [3.87, 20.13], 1)),
  'auger-bit': P(
    4,
    ['swing'],
    on(ALL, [12, 12], pulse(1, { t: 0, w: 0.6, h: -0.3 }), pulse(1, { t: 0.5, w: 0.5, h: 0.1 })),
  ),
  'spade-drill-bit': P(
    2,
    ['swing'],
    on(ALL, [12, 11.54], pulse(1, { t: 0, w: 0.6, h: -0.3 }), pulse(1, { t: 0.5, w: 0.5, h: 0.1 })),
  ),
  'forstner-bit': P(
    4,
    ['swing'],
    on(ALL, [12, 11.54], pulse(1, { t: 0, w: 0.6, h: -0.3 }), pulse(1, { t: 0.5, w: 0.5, h: 0.1 })),
  ),
}
