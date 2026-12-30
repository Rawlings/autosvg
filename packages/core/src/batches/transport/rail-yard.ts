// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rail-yard': 'transport',
  'rail-tie': 'transport',
  'kite-glider': 'transport',
  'airplane-wheel': 'transport',
  'baggage-tractor': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'rail-yard': () => [
    path('M7 2.5L7 21.5'),
    path('M12 2.5L12 21.5'),
    path('M12 7C12 12 20 13 20 17L20 21.5'),
    path('M4.5 7L14.5 7'),
    path('M4.5 17L14.5 17'),
  ],
  'rail-tie': (p) => [
    rect(2.5, 9, 19, 6, R(1.5, p, 3)),
    path('M7 3L7 21'),
    path('M17 3L17 21'),
    dot(4.5, 12),
    dot(19.5, 12),
  ],
  'kite-glider': (p) => [
    path('M2.5 11L12 4L21.5 11C18 9.5 15 9 12 9S6 9.5 2.5 11Z'),
    poly(
      [
        [12, 9],
        [16, 16],
        [8, 16],
      ],
      [1, 1, 1],
      p,
    ),
    path('M8.5 20L15 20'),
    round(17, 19.5, 1, p),
  ],
  'airplane-wheel': (p) => [
    path('M2.5 3C6.5 7 17.5 7 21.5 3'),
    path('M12 6L12 15.5'),
    rect(4.5, 10, 4.5, 11, R(2, p, 2.25)),
    rect(15, 10, 4.5, 11, R(2, p, 2.25)),
    path('M9 15.5L15 15.5'),
  ],
  'baggage-tractor': (p) => [
    poly(
      [
        [2.5, 11],
        [9, 11],
        [9, 14.5],
        [2.5, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [4, 11],
        [4, 6],
        [7.5, 6],
        [7.5, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(13, 8, 8.5, 6.5, R(1.5, p, 3.25)),
    path('M15.5 8L15.5 5.5L19 5.5L19 8'),
    path('M9 13.5L13 13.5'),
    round(5.5, 16.5, 2, p),
    round(17, 16.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rail-yard': P(5, ['press'], press(ALL, [12.25, 12], 1)),
  'rail-tie': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'kite-glider': P(4, ['lift'], lift(ALL, [12, 12.25], 1.2)),
  'airplane-wheel': P(5, ['bounce'], lift(ALL, [12, 21], 1)),
  'baggage-tractor': P(7, ['rattle'], rattle(ALL, [12, 18.5], 0.8)),
}
