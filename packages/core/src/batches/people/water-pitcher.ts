// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'water-pitcher': 'people',
  'team-puzzle': 'people',
  'ladder-climb': 'people',
  'performance-star': 'people',
  'employee-of-month-frame': 'people',
}

export const recipes: Record<string, Recipe> = {
  'water-pitcher': (p) => [
    poly(
      [
        [7.5, 3.5],
        [21, 3.5],
        [18, 7.5],
        [18, 21],
        [7.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [7.5, 7.5],
        [4, 7.5],
        [4, 16],
        [7.5, 16],
      ],
      [0, 2.5, 2.5, 0],
      p,
    ),
    path('M7.5 12C11 10.5 14.5 13.5 18 12'),
  ],
  'team-puzzle': () => [
    path(
      'M4 4L9.5 4C8.5 6.5 9.5 8 12 8S15.5 6.5 14.5 4L20 4L20 9.5C17.5 8.5 16 9.5 16 12S17.5 15.5 20 14.5L20 20L14.5 20C15.5 17.5 14.5 16 12 16S8.5 17.5 9.5 20L4 20L4 14.5C6.5 15.5 8 14.5 8 12S6.5 8.5 4 9.5Z',
    ),
  ],
  'ladder-climb': (p) => [
    path('M13 21.5L13 2.5'),
    path('M20 21.5L20 2.5'),
    path('M13 7L20 7M13 12L20 12M13 17L20 17'),
    round(7.5, 5.5, 2.5, p),
    path('M13 7L8.5 10.5L7.5 15L4.5 21.5'),
    path('M7.5 15L10.5 13.5L13 17'),
  ],
  'performance-star': (p) => [
    round(10, 7, 3, p),
    path('M4 21.5L4 18.5A6 6 0 0 1 16 18.5L16 21.5'),
    path('M17 2.5L17.9 4.5L20 4.7L18.4 6.1L18.9 8.2L17 7.1L15.1 8.2L15.6 6.1L14 4.7L16.1 4.5Z'),
  ],
  'employee-of-month-frame': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    round(12, 8.5, 2.5, p),
    path('M8 16.5C8 12 16 12 16 16.5Z'),
    path('M9 19L15 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'water-pitcher': P(3, ['swing'], swing(ALL, [11.88, 21], -8)),
  'team-puzzle': P(1, ['pop'], pop(ALL, [12, 12], 0.1)),
  'ladder-climb': P(6, ['lift'], lift([3, 4, 5], [8.75, 12.25], 1.2)),
  'performance-star': P(3, ['pop'], pop(2, [17, 5.35], 0.15)),
  'employee-of-month-frame': P(4, ['swing'], swing(ALL, [12, 2.5], 4)),
}
