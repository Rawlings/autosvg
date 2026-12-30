// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lumber-stack': 'industry',
  'timber-plank': 'industry',
  log: 'industry',
}

export const recipes: Record<string, Recipe> = {
  'lumber-stack': (p) => [
    rect(2.5, 15, 19, 5.5, R(1, p, 2.75)),
    rect(2.5, 9.5, 16, 5.5, R(1, p, 2.75)),
    rect(5.5, 4, 16, 5.5, R(1, p, 2.75)),
    path('M7 15L7 20.5'),
    path('M7 9.5L7 15'),
    path('M10 4L10 9.5'),
  ],
  'timber-plank': () => [
    path('M2.5 13.5L16.5 3.5L21.5 7L7.5 17Z'),
    path('M2.5 13.5L2.5 17L7.5 20.5L21.5 10.5L21.5 7'),
    path('M7.5 17L7.5 20.5'),
    path('M8 13.5C11 13.5 10.5 10.5 13 10S15.5 8 17 7'),
  ],
  log: (p) => [
    path('M6.5 7C8.7 7 10.5 9.9 10.5 13.5S8.7 20 6.5 20S2.5 17.1 2.5 13.5S4.3 7 6.5 7Z'),
    path('M6.5 7L17.5 7C19.7 7 21.5 9.9 21.5 13.5S19.7 20 17.5 20L6.5 20'),
    path('M6.5 11C7.3 11 7.7 12.1 7.7 13.5S7.3 16 6.5 16S5.3 14.9 5.3 13.5S5.7 11 6.5 11Z'),
    pline(
      [
        [12.5, 7],
        [14, 4],
        [17, 4],
        [17, 7],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M14 16L18 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lumber-stack': P(
    6,
    ['slide'],
    on([2, 5], [13.5, 6.75], pulse(1, { t: 0, w: 0.6, x: -1 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8 })),
  ),
  'timber-plank': P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
  log: P(5, ['swing'], swing(ALL, [12, 12], 8)),
}
