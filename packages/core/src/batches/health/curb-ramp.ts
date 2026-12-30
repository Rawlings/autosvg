// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'curb-ramp': 'health',
  'door-ramp': 'health',
  'stair-handrail': 'health',
  'toilet-frame': 'health',
  'commode-bucket': 'health',
  'long-handled-sponge': 'health',
  'lever-door-handle': 'health',
  'easy-open-scissors': 'health',
  'rocker-knife': 'health',
}

export const recipes: Record<string, Recipe> = {
  'curb-ramp': (p) => [
    path('M2.5 20L21.5 20'),
    pline(
      [
        [2.5, 20],
        [13, 13],
        [21.5, 13],
      ],
      [0, 2, 0],
      p,
    ),
    round(8, 8.5, 4, p),
    dot(8, 8.5),
  ],
  'door-ramp': (p) => [
    pline(
      [
        [9, 17],
        [9, 3],
        [18.5, 3],
        [18.5, 17],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    dot(12, 10),
    poly(
      [
        [2, 21],
        [9, 17],
        [21, 17],
        [21, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'stair-handrail': (p) => [
    pline(
      [
        [3, 20.5],
        [8.5, 20.5],
        [8.5, 16.5],
        [14, 16.5],
        [14, 12.5],
        [21, 12.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [3, 11.5],
        [15, 3],
        [21, 3],
      ],
      [0, 2, 0],
      p,
    ),
    path('M5.5 9.8L5.5 20.5'),
    path('M16.5 3L16.5 12.5'),
  ],
  'toilet-frame': (p) => [
    rect(3, 3, 5.5, 8.5, R(1.5, p, 2.75)),
    path('M3 11.5h13.5c0 3.5-2.5 6-6 6.5v3H6v-4.5c-2-1-3-3-3-5z'),
    path('M11 7L20.5 7'),
    path('M19 7L19 21'),
  ],
  'commode-bucket': (p) => [
    path('M5.5 10h13l-1.2 9.2a2 2 0 0 1-2 1.8H8.7a2 2 0 0 1-2-1.8z'),
    rect(3.5, 7, 17, 3, R(1.5, p, 1.5)),
    path('M8.5 7c0-5 7-5 7 0'),
    path('M9 14L15 14'),
  ],
  'long-handled-sponge': (p) => [
    path(
      'M18.72 5.28C20.34 5.78 21.05 7.62 20.41 8.96C21.26 10.37 20.13 12.07 18.72 12.35C18.22 13.98 16.17 14.47 15.04 13.2C13.63 13.48 12.49 12.35 12.92 11.08C11.65 11.51 10.52 10.37 10.8 8.96C9.53 7.83 10.02 5.78 11.65 5.28C11.93 3.87 13.63 2.74 15.04 3.59C16.38 2.95 18.22 3.66 18.72 5.28Z',
    ),
    dot(15, 7),
    dot(17, 9),
    path('M12.83 11.64L9.88 14.12'),
    poly(
      [
        [8.82, 13.06],
        [10.94, 15.18],
        [5.64, 20.49],
        [3.51, 18.36],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'lever-door-handle': (p) => [
    rect(4, 3, 8.5, 18, R(4, p, 4.25)),
    round(8.5, 9, 2, p),
    path('M10.5 9L18 9C20 9 21 10 21 12'),
    path('M8.25 14.5L8.25 17'),
  ],
  'easy-open-scissors': () => [path('M7 3L15 16.5'), path('M17 3L9 16.5'), path('M9 16.5c-3.5 6 9.5 6 6 0')],
  'rocker-knife': (p) => [
    path('M2.5 12h19c-1 5.2-5 8.5-9.5 8.5S3.5 17.2 2.5 12z'),
    path('M7.5 12L7.5 8'),
    path('M16.5 12L16.5 8'),
    rect(4.5, 4, 15, 4, R(2, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'curb-ramp': P(4, ['roll'], lift([2, 3], [8, 8.5], 1)),
  'door-ramp': P(3, ['open'], swing(1, [12, 10], 8)),
  'stair-handrail': P(4, ['climb'], press(1, [12, 7.25], 1)),
  'toilet-frame': P(4, ['support'], press([2, 3], [15.75, 21], 1)),
  'commode-bucket': P(4, ['lift'], lift([1, 2], [12, 6.63], 1.2)),
  'long-handled-sponge': P(5, ['scrub'], rattle(ALL, [12.42, 11.58], 1)),
  'lever-door-handle': withStates(
    P(4, ['press', 'open'], swing([1, 2], [8.25, 9], 25), on([1, 2], [8.25, 9], ramp(2, { r: 30 }))),
    ['open'],
  ),
  'easy-open-scissors': P(3, ['snip'], swing(0, [12, 11.5], -8), swing(1, [12, 11.5], 8)),
  'rocker-knife': P(4, ['rock'], swing(ALL, [12, 20.5], 12)),
}
