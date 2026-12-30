// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'thyroid-shield': 'medical',
  'contrast-injector': 'medical',
  'positioning-wedge': 'medical',
  'skin-mole': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'thyroid-shield': () => [
    path('M6 3.5C6 8 8.5 10 12 10C15.5 10 18 8 18 3.5L21 5C21 12 19 17 16 19.5C14 21.5 10 21.5 8 19.5C5 17 3 12 3 5Z'),
    path(
      'M9 12.5C7.5 14 8 17.5 9.5 17.5C11 17.5 11 15.5 12 15.5C13 15.5 13 17.5 14.5 17.5C16 17.5 16.5 14 15 12.5C13.5 12 13.5 14 12 14C10.5 14 10.5 12 9 12.5Z',
    ),
  ],
  'contrast-injector': (p) => [
    rect(5, 6, 5, 10, R(1.5, p, 2.5)),
    rect(14, 6, 5, 10, R(1.5, p, 2.5)),
    path('M7.5 6L7.5 3'),
    path('M5.5 3L9.5 3'),
    path('M16.5 6L16.5 3'),
    path('M14.5 3L18.5 3'),
    path('M7.5 16C7.5 19.5 12 18 12 21.5'),
    path('M16.5 16C16.5 19.5 12 18 12 21.5'),
  ],
  'positioning-wedge': (p) => [
    poly(
      [
        [2, 18.5],
        [13, 18.5],
        [20, 13.5],
        [20, 4.5],
        [13, 9.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M13 9.5L13 18.5'),
  ],
  'skin-mole': (p) => [
    round(10, 10, 7.5, p),
    path('M15.3 15.3L21 21'),
    path('M8 8C9.5 6.5 11 8.5 12.5 8.5C14 10 13 11 13 12C11.5 13.5 10.5 12 9 12.5C7 11.5 7.5 9.5 8 8Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'thyroid-shield': P(2, ['swing'], swing(ALL, [12, 3.5], 5)),
  'contrast-injector': P(
    8,
    ['press'],
    on([2, 3], [7.5, 4.5], pulse(1, { t: 0, w: 0.7, y: 1.5 })),
    on([4, 5], [16.5, 4.5], pulse(1, { t: 0.2, w: 0.7, y: 1.5 })),
  ),
  'positioning-wedge': P(2, ['rattle'], rattle(ALL, [11.9, 18.5], 0.8)),
  'skin-mole': P(3, ['pulse'], pop(2, [10.44, 10.06], 0.2)),
}
