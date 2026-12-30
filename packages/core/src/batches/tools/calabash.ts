// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  calabash: 'tools',
  'mate-gourd': 'tools',
  'djembe-mortar': 'tools',
  'clay-pot': 'tools',
  potjie: 'tools',
  'fondue-fork': 'tools',
}

export const recipes: Record<string, Recipe> = {
  calabash: () => [
    path(
      'M10 4C10 3 14 3 14 4C14 6 13 7 13 9C13 10.5 19 11.5 19 16C19 19.5 16 21.5 12 21.5S5 19.5 5 16C5 11.5 11 10.5 11 9C11 7 10 6 10 4Z',
    ),
    path('M9 15C8.5 17 9.5 18 11 18.5'),
  ],
  'mate-gourd': (p) => [
    path('M7 9L17 9C19 11 20 13 20 15C20 18.5 16.5 21 12 21S4 18.5 4 15C4 13 5 11 7 9Z'),
    path('M5.5 9L18.5 9'),
    pline(
      [
        [12.5, 9],
        [17, 3],
        [20, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path('M7.5 14.5C10 16 14 16 16.5 14.5'),
  ],
  'djembe-mortar': (p) => [
    path('M5 10L19 10C19 14 16 15 15 17L17 21.5L7 21.5L9 17C8 15 5 14 5 10Z'),
    path('M5 10L19 10'),
    path('M8.37 3.22L11.5 10'),
    poly(
      [
        [5.65, 4.14],
        [8.17, 2.51],
        [10.35, 5.86],
        [7.83, 7.49],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'clay-pot': () => [
    path('M8 4L16 4L16 6.5C19 8 21 10 21 13.5C21 17.5 17.5 20 12 20S3 17.5 3 13.5C3 10 5 8 8 6.5Z'),
    path('M8 4L16 4'),
    path('M3.15 12C6 14 7.5 10 10 12S13 10 15 12S18.5 11 20.85 12'),
  ],
  potjie: () => [
    path('M6.5 8L17.5 8C19.5 10 20 12 20 14C20 17 16.5 19 12 19S4 17 4 14C4 12 4.5 10 6.5 8Z'),
    path('M7 8c0-3 10-3 10 0'),
    path('M12 5.8L12 3.5'),
    path('M6.61 17.8L5 21.5'),
    path('M17.39 17.8L19 21.5'),
    path('M12 19L12 21.5'),
  ],
  'fondue-fork': (p) => [
    path('M15.83 4.6L13.71 6.72A2.5 2.5 45 0 0 17.24 10.26L19.36 8.14'),
    path('M13.71 10.26L9.11 14.85'),
    poly(
      [
        [8.05, 13.79],
        [10.17, 15.91],
        [5.93, 20.16],
        [3.81, 18.04],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  calabash: P(2, ['swing'], swing(ALL, [12, 21.5], 8)),
  'mate-gourd': P(4, ['swing'], swing(2, [12.5, 9], 8)),
  'djembe-mortar': P(4, ['press'], press([2, 3], [8.86, 10], 1.5)),
  'clay-pot': P(3, ['rattle'], rattle(ALL, [12, 20], 1)),
  potjie: P(6, ['boil'], rattle([1, 2], [12, 8], 0.8)),
  'fondue-fork': P(3, ['rattle'], rattle(ALL, [11.9, 12.07], 1)),
}
