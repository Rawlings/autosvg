// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wax-warmer': 'beauty',
  'wax-spatula': 'beauty',
  'sugaring-jar': 'beauty',
  epilator: 'beauty',
  'tanning-bed': 'beauty',
  'spray-tan-gun': 'beauty',
  'rolled-towel': 'beauty',
  'hair-towel-wrap': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'wax-warmer': (p) => [
    path('M4 10L20 10L20 18.5C20 20.3 18.8 21.5 17 21.5L7 21.5C5.2 21.5 4 20.3 4 18.5Z'),
    path('M2.5 10L21.5 10'),
    path('M12 10L17.5 2.5'),
    round(12, 15.5, 2, p),
    path('M12 13.5L12 15.5'),
  ],
  'wax-spatula': (p) => [
    poly(
      [
        [16.45, 3.51],
        [19.99, 7.05],
        [6.55, 20.49],
        [3.01, 16.95],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M11.15 8.82C12.91 9.17 12.91 9.88 12.56 10.94S12.91 12.71 14.68 12.35'),
    path('M18.5 14C19.5 15.5 20.3 16.4 20.3 17.4A1.8 1.8 0 0 1 16.7 17.4C16.7 16.4 17.5 15.5 18.5 14Z'),
  ],
  'sugaring-jar': (p) => [
    path('M6 8.5L18 8.5L18 18.5C18 20.3 16.8 21.5 15 21.5L9 21.5C7.2 21.5 6 20.3 6 18.5Z'),
    path('M4.5 8.5L19.5 8.5'),
    path('M6 11.5C8 11.5 8 14 9.5 14S10.5 11.5 12 11.5S14 12.5 15 12.5S16.5 11.5 18 11.5'),
    path('M12 8.5L17 2.5'),
    poly(
      [
        [12, 14.88],
        [14.12, 17],
        [12, 19.12],
        [9.88, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  epilator: (p) => [
    rect(6.5, 2.5, 11, 6.5, R(3, p, 3.25)),
    path('M9.5 2.5L9.5 9M12 2.5L12 9M14.5 2.5L14.5 9'),
    path('M8 8.68L8 17C8 19.8 9.5 21.5 12 21.5S16 19.8 16 17L16 8.68'),
    rect(11, 12, 2, 4.5, R(1, p, 1)),
  ],
  'tanning-bed': (p) => [
    path('M2.5 9C2.5 5 6.5 3.5 12 3.5S21.5 5 21.5 9Z'),
    rect(2.5, 15, 19, 3.5, R(1.75, p, 1.75)),
    path('M4.5 18.5L4.5 21M19.5 18.5L19.5 21'),
    path('M7 11L7 13M12 11L12 13M17 11L17 13'),
  ],
  'spray-tan-gun': (p) => [
    path('M8.5 6.5L21 6.5L21 11.5L16.5 11.5L17.5 19.5C17.7 20.7 17 21.5 15.8 21.5S14 20.9 13.8 19.7L13 11.5L8.5 11.5Z'),
    rect(13, 2.5, 6, 4, R(1.5, p, 2)),
    path('M13.3 14.57C12 15 11.5 13.5 11.5 11.5'),
    path('M6 6L3.5 4.5M6 9L3.5 9M6 12L3.5 13.5'),
  ],
  'rolled-towel': () => [
    path(
      'M7 21C4.2 21 2.5 19 2.5 16.5S4.5 12 7 12S11.5 14 11.5 16.5C11.5 18.3 10.2 19.5 8.5 19.5S5.7 18.3 5.7 16.7S6.6 14.7 7.7 14.7',
    ),
    path(
      'M16.5 21C13.7 21 12 19 12 16.5S14 12 16.5 12S21 14 21 16.5C21 18.3 19.7 19.5 18 19.5S15.2 18.3 15.2 16.7S16.1 14.7 17.2 14.7',
    ),
    path(
      'M11.75 12.3C8.95 12.3 7.25 10.3 7.25 7.8S9.25 3.2 11.75 3.2S16.25 5.2 16.25 7.7C16.25 9.5 14.95 10.7 13.25 10.7S10.45 9.5 10.45 7.9S11.35 5.9 12.45 5.9',
    ),
  ],
  'hair-towel-wrap': () => [
    path('M6 11.5C3.5 8.5 5 4.5 9 4.5C11 2 16 2 18 4.5C20.5 6.5 20 9.5 18 11.5C15 9 9 9 6 11.5Z'),
    path('M9 4.5C12 5 15 7 15.73 10.24'),
    path('M6 11.5L6 13C6 17.5 9 21.5 12 21.5S18 17.5 18 13L18 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wax-warmer': P(5, ['swing'], swing(2, [12, 10], -8)),
  'wax-spatula': P(3, ['swing'], swing([0, 1], [11.5, 12], 8)),
  'sugaring-jar': P(5, ['swing'], swing(3, [12, 8.5], -8)),
  epilator: P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'tanning-bed': withStates(P(4, ['lift', 'open'], lift(0, [12, 6.25], 0.8), on(0, [21, 9], ramp(2, { r: 10 }))), [
    'open',
  ]),
  'spray-tan-gun': P(4, ['press'], press(2, [12.4, 13.07], 0.8)),
  'rolled-towel': P(3, ['rattle'], rattle(2, [11.75, 12.3], 0.8)),
  'hair-towel-wrap': P(3, ['press'], press([0, 1], [12.24, 11.5], 0.8)),
}
