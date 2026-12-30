// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cell-tower': 'connectivity',
  'telephone-pole': 'connectivity',
  'rotary-phone': 'connectivity',
  payphone: 'connectivity',
  'cordless-phone': 'connectivity',
  'desk-phone': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'cell-tower': (p) => [
    pline(
      [
        [7.5, 21],
        [12, 8],
        [16.5, 21],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M9.2 16L14.8 16'),
    dot(12, 8),
    path('M8.5 11.5Q5.5 8 8.5 4.5M15.5 11.5Q18.5 8 15.5 4.5'),
    path('M5.5 13.5Q0.5 8 5.5 2.5M18.5 13.5Q23.5 8 18.5 2.5'),
  ],
  'telephone-pole': () => [
    path('M12 2.8L12 21.5'),
    path('M3.5 6.5L20.5 6.5'),
    path('M6 11.5L18 11.5'),
    path('M5 6.5L5 4'),
    path('M19 6.5L19 4'),
    path('M8 21.5L16 21.5'),
  ],
  'rotary-phone': (p) => [
    path('M3 9.5L3 8C3 2 21 2 21 8L21 9.5L16.5 9.5L16.5 7L7.5 7L7.5 9.5Z'),
    poly(
      [
        [7, 10.5],
        [17, 10.5],
        [21, 21],
        [3, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 16, 3, p),
    dot(12, 16),
  ],
  payphone: (p) => [
    rect(10, 3, 11, 18, R(2, p, 5.5)),
    rect(13, 6, 5, 4, R(0.5, p, 2)),
    dot(13.5, 13.5),
    dot(17.5, 13.5),
    path('M13.5 17.5L17.5 17.5'),
    rect(3, 5, 3.5, 10, R(1.75, p, 1.75)),
    path('M4.75 15L4.75 17C4.75 20.5 8.25 20.5 10 18.5'),
  ],
  'cordless-phone': (p) => [
    rect(7, 6, 10, 15.5, R(3, p, 5)),
    path('M14.5 6L14.5 2.5'),
    rect(9.5, 8.5, 5, 4.5, R(0.5, p, 2.25)),
    dot(10, 16),
    dot(14, 16),
    dot(12, 18.5),
  ],
  'desk-phone': (p) => [
    rect(3, 3.5, 5.5, 17, R(2.75, p, 2.75)),
    rect(8.5, 5, 12.5, 15, R(2, p, 6.25)),
    rect(11.5, 7.5, 6.5, 4, R(0.5, p, 2)),
    dot(12, 15.5),
    dot(15, 15.5),
    dot(18, 15.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cell-tower': P(5, ['pulse'], pop([3, 4], [12, 8], 0.1)),
  'telephone-pole': P(6, ['sway'], swing(ALL, [12, 21.5], 3)),
  'rotary-phone': P(4, ['ring'], rattle(ALL, [12, 12.25], 0.8)),
  payphone: P(7, ['ring'], rattle(5, [4.75, 10], 0.8)),
  'cordless-phone': P(6, ['ring'], rattle(ALL, [12, 21.5], 0.8)),
  'desk-phone': P(6, ['ring'], rattle(0, [5.75, 12], 0.8)),
}
