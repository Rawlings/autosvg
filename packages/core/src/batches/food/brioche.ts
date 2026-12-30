// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  brioche: 'food',
  challah: 'food',
  'dinner-roll': 'food',
  'kaiser-roll': 'food',
  palmier: 'food',
  turnover: 'food',
  'fruit-tart': 'food',
  'lemon-tart': 'food',
}

export const recipes: Record<string, Recipe> = {
  brioche: () => [
    path(
      'M4 12.5C5.5 11 7 11 8 12.5C9 11 10.8 11 12 12.5C13.2 11 15 11 16 12.5C17 11 18.5 11 20 12.5L17.5 19.5C17.2 20.4 16.7 21 15.7 21L8.3 21C7.3 21 6.8 20.4 6.5 19.5Z',
    ),
    path('M8.88 11.66C7.5 9.5 7.5 8 8 7C8.8 5 10.2 3.5 12 3.5S15.2 5 16 7C16.5 8 16.5 9.5 15.12 11.66'),
  ],
  challah: () => [
    path(
      'M12 2.5C15.2 2.5 17 4.5 16.5 7C19.5 8 20 11.5 17.7 13C19.7 15 18.5 18 15.7 18.5C15.2 20.5 13.5 21.5 12 21.5S8.8 20.5 8.3 18.5C5.5 18 4.3 15 6.3 13C4 11.5 4.5 8 7.5 7C7 4.5 8.8 2.5 12 2.5Z',
    ),
    path('M7.5 7C10.3 7.5 12 9 12 11.5C12 9 13.7 7.5 16.5 7'),
    path('M6.3 13C9.6 13.5 12 15 12 17.5C12 15 14.4 13.5 17.7 13'),
  ],
  'dinner-roll': (p) => [
    path('M3.09 13.09C2.5 9.5 3.7 7 5.7 7S8.9 9.5 8.9 12.5'),
    path('M8.8 12.5C8.8 9.5 10 7 12 7S15.2 9.5 15.2 12.5'),
    path('M15.1 12.5C15.1 9.5 16.3 7 18.3 7S21.5 9.5 20.91 13.09'),
    rect(2.5, 12.5, 19, 5, R(2, p, 2.5)),
  ],
  'kaiser-roll': (p) => [
    round(12, 12, 9, p),
    path('M12 12C11.5 9 13 6.5 16 5.5'),
    path('M12 12C14.5 10.2 17.5 10.8 19 13'),
    path('M12 12C14.5 13.5 15 16.5 13.5 19'),
    path('M12 12C11 14.8 8.2 16 5.5 15'),
    path('M12 12C9 12.2 6.5 10 6.5 7'),
  ],
  palmier: () => [
    path(
      'M12 20.5C7 16.5 2.5 13 2.5 8.5C2.5 5.7 4.7 3.5 7.3 3.5C10 3.5 12 5.5 12 8C12 5.5 14 3.5 16.7 3.5C19.3 3.5 21.5 5.7 21.5 8.5C21.5 13 17 16.5 12 20.5Z',
    ),
    path('M12 8C12 11 10 13 8 12.5S6 9 8 8.7'),
    path('M12 8C12 11 14 13 16 12.5S18 9 16 8.7'),
    path('M12 8L12 20.5'),
  ],
  turnover: () => [
    path(
      'M3 17C3 11 7 6.5 12 6.5S21 11 21 17C19.5 18 18 18 16.5 17C15 18 13.5 18 12 17C10.5 18 9 18 7.5 17C6 18 4.5 18 3 17Z',
    ),
    path('M8.5 12.5L10 11'),
    path('M11.5 13.5L13 12'),
    path('M14.5 14.5L16 13'),
  ],
  'fruit-tart': (p) => [
    poly(
      [
        [3, 13],
        [21, 13],
        [19, 20],
        [5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 13L8.5 20'),
    path('M12 13L12 20'),
    path('M16 13L15.5 20'),
    round(8, 10, 2.5, p),
    round(16, 10, 2.5, p),
    round(12, 8, 3, p),
  ],
  'lemon-tart': (p) => [
    poly(
      [
        [2.5, 14],
        [21.5, 14],
        [19, 20],
        [5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M5.5 14C5.5 9 8.5 5 12 5S18.5 9 18.5 14Z'),
    path('M12 14L12 5'),
    path('M12 14L7.28 7.85'),
    path('M12 14L16.72 7.85'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  brioche: P(2, ['rise'], lift(1, [12, 7.58], 1)),
  challah: P(3, ['rise'], pop(ALL, [12, 12], 0.1)),
  'dinner-roll': P(4, ['rise'], lift([0, 1, 2], [12, 10.04], 1)),
  'kaiser-roll': P(6, ['spin'], swing(ALL, [12, 12], 20)),
  palmier: P(4, ['rise'], pop(ALL, [12, 12], 0.1)),
  turnover: P(4, ['rise'], pop(ALL, [12, 17.75], 0.1)),
  'fruit-tart': P(7, ['bounce'], pop([4, 5, 6], [12, 12.5], 0.1)),
  'lemon-tart': P(5, ['garnish'], pop([1, 2, 3, 4], [12, 14], 0.1)),
}
