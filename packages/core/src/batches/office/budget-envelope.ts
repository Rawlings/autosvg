// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'budget-envelope': 'office',
  'credit-score-gauge': 'office',
  'tax-calculator': 'office',
  'percent-badge': 'office',
}

export const recipes: Record<string, Recipe> = {
  'budget-envelope': (p) => [
    rect(2.5, 4.5, 19, 15.5, R(2, p, 7.75)),
    path('M2.58 5.94L12 10L21.42 5.94'),
    path('M14 12.5C13.2 11.7 10 11.7 10 13S14 14 14 15.5S10.8 17 10 16.2M12 10L12 20'),
  ],
  'credit-score-gauge': (p) => [
    path('M3 15A9 9 0 0 1 21 15'),
    path('M12.91 13.81L16 9.5'),
    round(12, 15, 1.5, p),
    path('M3 18.5L8 18.5'),
    path('M16 18.5L21 18.5'),
  ],
  'tax-calculator': (p) => [
    rect(4.5, 2.5, 15, 19, R(2.5, p, 7.5)),
    rect(7.5, 5.5, 9, 4, R(1, p, 2)),
    path('M8 18L12 13.5'),
    dot(8.5, 14),
    dot(11.5, 17.5),
    path('M14 14L16 14'),
    path('M14 17.5L16 17.5'),
  ],
  'percent-badge': () => [
    path(
      'M12 2.5L14.5 4.5L17.7 4.3L18.5 7.5L21.2 9.2L20 12L21.2 14.8L18.5 16.5L17.7 19.7L14.5 19.5L12 21.5L9.5 19.5L6.3 19.7L5.5 16.5L2.8 14.8L4 12L2.8 9.2L5.5 7.5L6.3 4.3L9.5 4.5Z',
    ),
    path('M9 15L15 9'),
    dot(9.5, 9.5),
    dot(14.5, 14.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'budget-envelope': P(3, ['pop'], pop(ALL, [12, 12.25], 0.1)),
  'credit-score-gauge': P(5, ['swing'], swing(1, [12, 15], 30)),
  'tax-calculator': P(
    7,
    ['press'],
    press([2, 3, 4], [10, 15.75], 0.8),
    on([5, 6], [15, 15.75], pulse(1, { t: 0.4, w: 0.5, y: 1 })),
  ),
  'percent-badge': P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
}
