// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pipe-notcher': 'industry',
  'pipe-beveler': 'industry',
  'orbital-welder': 'industry',
  'roll-pin': 'industry',
  'shaft-key': 'industry',
  'disc-spring': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'pipe-notcher': (p) => [
    round(12, 6, 3.5, p),
    path('M7 21.5L7 10.5C8 13.3 9.7 14.7 12 14.7S16 13.3 17 10.5L17 21.5Z'),
  ],
  'pipe-beveler': (p) => [
    poly(
      [
        [2.5, 6],
        [11, 6],
        [15, 10],
        [15, 14],
        [11, 18],
        [2.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M11 6L11 18'),
    poly(
      [
        [18, 3.5],
        [21.5, 7],
        [17, 8],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [18, 20.5],
        [21.5, 17],
        [17, 16],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'orbital-welder': (p) => [
    round(12, 13, 3.5, p),
    path('M20 13A8 8 0 1 1 15.88 6.03'),
    pline(
      [
        [15.5, 2.8],
        [16, 6.1],
        [12.8, 7.3],
      ],
      [0, 0.5, 0],
      p,
    ),
    round(12, 13, 0.5, p),
  ],
  'roll-pin': () => [
    path('M10.5 9.4C8.4 9 7 7.6 7 6C7 4 9.2 2.5 12 2.5S17 4 17 6C17 7.6 15.6 9 13.5 9.4'),
    path('M7 6L7 18C7 19.8 8.5 21 10.5 21.4L10.5 9.4'),
    path('M17 6L17 18C17 19.8 15.5 21 13.5 21.4L13.5 9.4'),
  ],
  'shaft-key': (p) => [path('M9.5 9A6.2 6.2 0 1 0 14.5 9L14.5 13L9.5 13Z'), rect(9.5, 3, 5, 3.5, R(0.5, p, 1.75))],
  'disc-spring': () => [
    path('M2.5 14.5C2.5 17.5 6.7 19.5 12 19.5S21.5 17.5 21.5 14.5S17.3 9.5 12 9.5S2.5 11.5 2.5 14.5Z'),
    path('M8 7C8 5.8 9.8 5 12 5S16 5.8 16 7S14.2 9 12 9S8 8.2 8 7Z'),
    path('M8 7L2.5 14.5'),
    path('M16 7L21.5 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pipe-notcher': P(2, ['fit'], lift(1, [12, 16], 1.5)),
  'pipe-beveler': P(4, ['cut'], rattle([2, 3], [19.08, 12], 1)),
  'orbital-welder': P(4, ['orbit'], swing([1, 2], [12, 13], 25)),
  'roll-pin': P(3, ['bounce'], lift(ALL, [12, 21.4], 1)),
  'shaft-key': P(2, ['seat'], press(1, [12, 6.5], 1.5)),
  'disc-spring': P(
    4,
    ['spring'],
    on([1, 2, 3], [12, 14.5], pulse(1, { t: 0, w: 0.6, s: -0.06 })),
    on(0, [12, 19.5], pulse(1, { t: 0.3, w: 0.6, s: 0.04 })),
  ),
}
