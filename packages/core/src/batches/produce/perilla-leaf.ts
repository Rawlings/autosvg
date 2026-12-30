// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, ramp, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'perilla-leaf': 'produce',
  'korean-pear': 'produce',
  'gochujang-tub': 'produce',
}

export const recipes: Record<string, Recipe> = {
  'perilla-leaf': () => [
    path(
      'M12 2.5Q13.5 4.5 15 5Q15.5 6.5 17.5 7Q17.5 9 19.5 10Q18.7 11.5 20 13Q18.2 14 18.5 16Q16.5 16 15.5 17.8Q13.5 17.5 12 19Q10.5 17.5 8.5 17.8Q7.5 16 5.5 16Q5.8 14 4 13Q5.3 11.5 4.5 10Q6.5 9 6.5 7Q8.5 6.5 9 5Q10.5 4.5 12 2.5Z',
    ),
    path('M12 7L12 21.5'),
    path('M12 12L8.5 9.5'),
    path('M12 12L15.5 9.5'),
    path('M12 16L8.5 13.5'),
    path('M12 16L15.5 13.5'),
  ],
  'korean-pear': () => [
    path('M12 6.5C17.5 6.5 21 9.5 21 14S17.5 21.5 12 21.5S3 18.5 3 14S6.5 6.5 12 6.5Z'),
    path('M12 6.5C12 4.5 12.8 3.5 14 2.5'),
    path('M12.5 4.5C11 2.5 8.5 2 6.5 3C8 5 10.5 5.5 12.5 4.5Z'),
    dot(8, 12),
    dot(15.5, 15),
    dot(9.5, 17),
  ],
  'gochujang-tub': (p) => [
    path('M4.5 7.5L19.5 7.5L18.5 18.5C18.4 19.3 17.8 20 17 20L7 20C6.2 20 5.6 19.3 5.5 18.5Z'),
    rect(3.5, 4, 17, 3.5, R(1.5, p, 1.75)),
    path('M8.5 11.5C10.5 10.5 12.5 11 13 12.5C13.5 14.5 14.5 16 16.5 16.5C13.5 18 9 16.5 8.5 11.5Z'),
    path('M10.5 11C10.5 10.2 11 9.8 11.7 9.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'perilla-leaf': P(6, ['wobble'], swing(ALL, [12, 21.5], 6)),
  'korean-pear': P(6, ['bounce'], lift(ALL, [12, 21.5], 1)),
  'gochujang-tub': withStates(P(4, ['lift', 'open'], lift(1, [12, 5.75], 0.9), on(1, [20, 7.5], ramp(2, { r: 12 }))), [
    'open',
  ]),
}
