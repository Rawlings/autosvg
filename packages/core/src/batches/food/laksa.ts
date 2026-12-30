// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  laksa: 'food',
  'nasi-lemak': 'food',
  'mango-sticky-rice': 'food',
  'tom-yum': 'food',
  'roti-canai': 'food',
  ketupat: 'food',
  lumpia: 'food',
  'halo-halo': 'food',
}

export const recipes: Record<string, Recipe> = {
  laksa: (p) => [
    path('M3 12h18c0 5-4 8-9 8s-9-3-9-8z'),
    path('M6 12C5.5 7 8.5 3.5 13 3.5C16.5 3.5 19 5.5 19 8.5L15.5 9.5C15.3 8 14.3 7.2 12.8 7.3C11 7.5 10 9.5 10 12'),
    path('M15.5 9.5L16 12'),
    path('M18.5 8.5L20.5 5.5'),
    path('M18.5 8.5L21.5 9.5'),
    pline(
      [
        [9.5, 19.75],
        [9.5, 21.5],
        [14.5, 21.5],
        [14.5, 19.75],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'nasi-lemak': () => [
    path('M2.5 14L21.5 14C19.5 17 16 18.5 12 18.5S4.5 17 2.5 14Z'),
    path('M4 14C4 4.5 14 4.5 14 14'),
    path('M18.5 6C20.3 6 21.5 9 21.5 11S20.2 14 18.5 14S15.5 13 15.5 11S16.7 6 18.5 6Z'),
    dot(18.5, 11),
  ],
  'mango-sticky-rice': () => [
    path('M3 20L21.5 20'),
    path('M3 20C3 12 11.5 12 11.5 20'),
    path('M14 19C11.5 16.5 12.5 12 15.5 10S21.5 8.5 21.5 11.5S20 18 17 19C15.5 19.5 15 19.5 14 19Z'),
    path('M18 9C18 6.5 19 5 21.5 4C21.5 6.5 20.5 8.5 18 9Z'),
  ],
  'tom-yum': (p) => [
    path('M3 11L21 11C21 15.5 17 18.5 12 18.5S3 15.5 3 11Z'),
    pline(
      [
        [9.5, 11],
        [10.5, 3.5],
        [13.5, 3.5],
        [14.5, 11],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.07 17.82L7 20.5'),
    path('M15.93 17.82L17 20.5'),
    path('M5.5 4.5L5.5 7.5'),
    path('M18.5 4.5L18.5 7.5'),
  ],
  'roti-canai': () => [
    path(
      'M9.5 3.5C11.5 3.5 12 5 13.5 5.5S15.5 7.5 15 9C15.8 11 14.5 12.5 13 13C12 14.8 10 15 8.5 14.5C6.5 14.8 5 13.5 4.5 12C3 10.5 3 8.5 4.5 7.5C5 5 7.5 3.5 9.5 3.5Z',
    ),
    path('M6.5 8C7.5 7 8.5 7 9.5 8S11.5 9 12.5 8'),
    path('M6.5 11C7.5 10 8.5 10 9.5 11S11.5 12 12.5 11'),
    path('M13 16L21.5 16C21.5 19 19.6 21 17.25 21S13 19 13 16Z'),
  ],
  ketupat: (p) => [
    poly(
      [
        [12, 2.5],
        [20, 10.5],
        [12, 18.5],
        [4, 10.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.67 7.83L14.67 15.83'),
    path('M9.33 5.17L17.33 13.17'),
    path('M14.67 5.17L6.67 13.17'),
    path('M17.33 7.83L9.33 15.83'),
    path('M9.5 21.5L12 18.5L14.5 21.5'),
  ],
  lumpia: () => [
    path('M5.5 3.5L18.5 3.5C21.5 3.5 21.5 9 18.5 9L5.5 9C2.5 9 2.5 3.5 5.5 3.5Z'),
    path('M5.5 3.5C7.5 5 7.5 7.5 5.5 9'),
    path('M5.5 11L18.5 11C21.5 11 21.5 16.5 18.5 16.5L5.5 16.5C2.5 16.5 2.5 11 5.5 11Z'),
    path('M5.5 11C7.5 12.5 7.5 15 5.5 16.5'),
    path('M14 18.5L21 18.5C21 20.5 19.5 21.5 17.5 21.5S14 20.5 14 18.5Z'),
  ],
  'halo-halo': () => [
    path('M6 9L18 9L15.5 21L8.5 21Z'),
    path('M8 9C8 3.5 15.5 3.5 15.5 9'),
    path('M7 14L17 14'),
    path('M14.65 6.27L19 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  laksa: P(6, ['bounce'], lift([1, 2, 3, 4], [13.72, 7.75], 1)),
  'nasi-lemak': P(4, ['bounce'], lift(1, [9, 14], 1)),
  'mango-sticky-rice': P(4, ['bounce'], lift([2, 3], [17.04, 19.38], 1)),
  'tom-yum': P(6, ['boil'], rattle(ALL, [12, 20.5], 0.8)),
  'roti-canai': P(4, ['bounce'], lift([0, 1, 2], [9.31, 9.12], 1)),
  ketupat: P(6, ['sway'], swing(ALL, [12, 2.5], 6)),
  lumpia: P(5, ['bounce'], lift([0, 1], [12, 6.25], 1)),
  'halo-halo': P(4, ['pop'], pop(1, [11.75, 9], 0.12)),
}
