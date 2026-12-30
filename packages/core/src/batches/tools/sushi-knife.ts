// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, ramp, swing, withStates } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sushi-knife': 'tools',
  'matcha-whisk': 'tools',
  donabe: 'tools',
  'rice-paddle': 'tools',
  'tamagoyaki-pan': 'tools',
  'soy-dispenser': 'tools',
  'paper-lantern': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'sushi-knife': (p) => [
    path('M9 12.5L20.5 3C21.3 6.5 19 11 12 15.5Z'),
    poly(
      [
        [3, 18.5],
        [9, 12.5],
        [11.5, 15],
        [5.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.5 14L10 16.5'),
  ],
  'matcha-whisk': (p) => [
    rect(9, 14, 6, 7.5, R(1.5, p, 3)),
    path('M9 16.5L15 16.5'),
    path('M9.67 14.25C4 10.5 3.5 3 8.5 2.5Q10.8 2.5 10.8 5.3'),
    path('M14.33 14.25C20 10.5 20.5 3 15.5 2.5Q13.2 2.5 13.2 5.3'),
    path('M11 14C8.8 11.5 8 9 8.5 6.5M13 14C15.2 11.5 16 9 15.5 6.5M12 14L12 7.5'),
  ],
  donabe: () => [
    path('M4.5 11.5L19.5 11.5C19.5 16.5 17 20 14 20L10 20C7 20 4.5 16.5 4.5 11.5Z'),
    path('M4 11.5C5 7.5 8 6 12 6S19 7.5 20 11.5Z'),
    path('M10 6.14L10 4.5C10 3 14 3 14 4.5L14 6.14'),
    path('M2.5 13.8L4.7 13.8'),
    path('M19.3 13.8L21.5 13.8'),
  ],
  'rice-paddle': () => [
    path(
      'M19 5C22.18 8.18 21.83 12.07 19 14.9C16.52 17.38 13.34 17.02 10.51 16.32L6.27 20.56C5.35 21.48 4.36 21.48 3.44 20.56S2.52 18.65 3.44 17.73L7.68 13.49C6.98 10.66 6.62 7.48 9.1 5C11.93 2.17 15.82 1.82 19 5Z',
    ),
    path('M13.34 7.12L12.99 8.89M17.23 9.6L15.6 10.52M12.28 11.72L13.2 13.35'),
  ],
  'tamagoyaki-pan': (p) => [
    path('M2.5 12L15.5 12L14.5 16C14.3 16.8 13.7 17.2 13 17.2L5 17.2C4.3 17.2 3.7 16.8 3.5 16Z'),
    rect(4, 6.5, 10, 5.5, R(2.5, p, 2.75)),
    path('M7 9.3L9.5 9.3'),
    poly(
      [
        [14.8, 12],
        [20.5, 7],
        [22, 8.7],
        [15.3, 14.5],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
  ],
  'soy-dispenser': (p) => [
    path(
      'M7.5 10L16.5 10C18.5 12 20 14.5 20 17C20 20 18.5 21.5 16 21.5L8 21.5C5.5 21.5 4 20 4 17C4 14.5 5.5 12 7.5 10Z',
    ),
    path('M7.5 10L7.5 6.5Q7.5 5 9.5 5L14.5 5Q16.5 5 16.5 6.5L16.5 10'),
    pline(
      [
        [7.62, 5.85],
        [4, 4.8],
        [7.5, 8.8],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [10, 5],
        [10, 3],
        [14, 3],
        [14, 5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M4.19 15.5Q8.2 17 12 15.5T19.81 15.5'),
  ],
  'paper-lantern': (p) => [
    path('M9 7C5.5 8 4 10.5 4 13S5.5 18 9 19L15 19C18.5 18 20 15.5 20 13S18.5 8 15 7Z'),
    rect(8.5, 4.5, 7, 2.5, R(0.5, p, 1.25)),
    rect(8.5, 19, 7, 2.5, R(0.5, p, 1.25)),
    path('M4.32 11C9.2 12.5 14.8 12.5 19.68 11'),
    path('M4.32 15C9.2 16.5 14.8 16.5 19.68 15'),
    path('M12 4.5L12 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sushi-knife': P(3, ['chop'], swing(ALL, [3.41, 20.59], 8)),
  'matcha-whisk': P(5, ['rattle'], swing(ALL, [12, 21.5], 7)),
  donabe: withStates(
    P(5, ['lift', 'open'], lift([1, 2], [12, 7.44], 1.2), on([1, 2], [20, 11.5], ramp(2, { r: 16 }))),
    ['open'],
  ),
  'rice-paddle': P(2, ['tip'], swing(ALL, [2.75, 21.25], 10)),
  'tamagoyaki-pan': P(
    4,
    ['toss'],
    on([0, 1, 2, 3], [21.67, 11.85], pulse(1, { t: 0, w: 0.6, r: 8 })),
    on([1, 2], [9, 9.25], pulse(1, { t: 0.2, w: 0.6, y: -2 })),
  ),
  'soy-dispenser': P(5, ['tip'], swing(ALL, [12, 21.5], 7)),
  'paper-lantern': withStates(P(6, ['sway', 'on'], swing(ALL, [12, 3], 8)), ['on'], ['M2 13L3 13', 'M21 13L22 13']),
}
