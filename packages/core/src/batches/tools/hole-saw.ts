// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hole-saw': 'tools',
  'countersink-bit': 'tools',
  'router-bit': 'tools',
  'saw-blade': 'tools',
  'bar-clamp': 'tools',
  'spring-clamp': 'tools',
  'corner-clamp': 'tools',
  'bench-vise': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'hole-saw': (p) => [
    rect(10, 2.5, 4, 5, R(1, p, 2)),
    poly(
      [
        [4.5, 7.5],
        [19.5, 7.5],
        [19.5, 18],
        [17, 15.5],
        [14.5, 18],
        [12, 15.5],
        [9.5, 18],
        [7, 15.5],
        [4.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4.5 11L19.5 11'),
    path('M12 15.71L12 21.5'),
  ],
  'countersink-bit': (p) => [
    rect(10, 2.5, 4, 8, R(0.5, p, 2)),
    poly(
      [
        [4.5, 10.5],
        [19.5, 10.5],
        [12, 21],
      ],
      [1, 1, 1],
      p,
    ),
    path('M9 10.5L12 21'),
    path('M15 10.5L12 21'),
  ],
  'router-bit': (p) => [
    rect(10, 2.5, 4, 7.5, R(0.5, p, 2)),
    path('M7.5 10L16.5 10C16.5 13.5 18 16 20.5 17L3.5 17C6 16 7.5 13.5 7.5 10Z'),
    path('M12 10L12 17'),
    rect(9, 17, 6, 4.5, R(1.5, p, 2.25)),
  ],
  'saw-blade': (p) => [
    path(
      'M19 12L20 16.5L18 16L16 20.5L14 19L10 21.5L10 19L5 18.5L6 16L2.5 13L5 12L4 7L6 8L8 3.5L10 5L14 2.5L14 5L19 5.5L18 8L21.5 11Z',
    ),
    round(12, 12, 2.5, p),
  ],
  'bar-clamp': (p) => [
    rect(4.5, 2.5, 3.5, 19, R(1, p, 1.75)),
    poly(
      [
        [8, 3.5],
        [18.5, 3.5],
        [18.5, 7.5],
        [8, 7.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [8, 11.5],
        [18.5, 11.5],
        [18.5, 14.5],
        [8, 14.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M15 14.5L15 19.5'),
    path('M11.5 19.5L18.5 19.5'),
  ],
  'spring-clamp': (p) => [
    path('M6.75 3.8L12 11C15.5 15.5 16 18 13 21.5'),
    path('M17.25 3.8L12 11C8.5 15.5 8 18 11 21.5'),
    round(12, 11, 2.5, p),
    poly(
      [
        [2.72, 4.32],
        [5.47, 2.16],
        [9.78, 7.68],
        [7.03, 9.84],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    poly(
      [
        [18.53, 2.16],
        [21.28, 4.32],
        [16.97, 9.84],
        [14.22, 7.68],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'corner-clamp': (p) => [
    pline(
      [
        [3, 3],
        [3, 21],
        [21, 21],
      ],
      [0, 1.5, 0],
      p,
    ),
    poly(
      [
        [6.5, 3],
        [10, 3],
        [10, 14],
        [21, 14],
        [21, 17.5],
        [6.5, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10.15 13.85L18 6'),
    path('M15.5 3.5L20.5 8.5'),
  ],
  'bench-vise': (p) => [
    rect(4.5, 3.5, 4.5, 8.5, R(1, p, 2.25)),
    rect(11.5, 3.5, 4.5, 8.5, R(1, p, 2.25)),
    rect(3.5, 12, 14, 4, R(1, p, 2)),
    poly(
      [
        [6, 16],
        [15, 16],
        [17, 20],
        [4, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17.5 14L20.5 14'),
    path('M20.5 10L20.5 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hole-saw': P(
    4,
    ['swing'],
    on(ALL, [12, 12], pulse(1, { t: 0, w: 0.6, h: -0.2 }), pulse(1, { t: 0.5, w: 0.5, h: 0.1 })),
  ),
  'countersink-bit': P(
    4,
    ['swing'],
    on(ALL, [12, 11.75], pulse(1, { t: 0, w: 0.6, h: -0.2 }), pulse(1, { t: 0.5, w: 0.5, h: 0.1 })),
  ),
  'router-bit': P(
    4,
    ['swing'],
    on(ALL, [12, 12], pulse(1, { t: 0, w: 0.6, h: -0.2 }), pulse(1, { t: 0.5, w: 0.5, h: 0.1 })),
  ),
  'saw-blade': P(2, ['swing'], swing(ALL, [12, 12], 30)),
  'bar-clamp': P(
    5,
    ['press'],
    on([2, 3, 4], [13.25, 15.5], pulse(1, { t: 0, w: 0.6, y: -1.2 }), pulse(1, { t: 0.5, w: 0.5, y: 0.8 })),
  ),
  'spring-clamp': P(5, ['press'], press(ALL, [12, 21.5], 1)),
  'corner-clamp': P(
    4,
    ['press'],
    on([2, 3], [15.32, 8.68], pulse(1, { t: 0, w: 0.6, x: -1, y: 1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8, y: -0.8 })),
  ),
  'bench-vise': P(
    6,
    ['press'],
    on(1, [13.75, 7.75], pulse(1, { t: 0, w: 0.6, x: -1.2 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8 })),
  ),
}
