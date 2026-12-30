// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'round-cut-gem': 'design',
  'emerald-cut-gem': 'design',
  'pear-cut-gem': 'design',
}

export const recipes: Record<string, Recipe> = {
  'round-cut-gem': (p) => [
    round(12, 12, 9, p),
    poly(
      [
        [16.6, 13.9],
        [13.9, 16.6],
        [10.1, 16.6],
        [7.4, 13.9],
        [7.4, 10.1],
        [10.1, 7.4],
        [13.9, 7.4],
        [16.6, 10.1],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path(
      'M16.6 13.9L20.3 15.4M13.9 16.6L15.4 20.3M10.1 16.6L8.6 20.3M7.4 13.9L3.7 15.4M7.4 10.1L3.7 8.6M10.1 7.4L8.6 3.7M13.9 7.4L15.4 3.7M16.6 10.1L20.3 8.6',
    ),
  ],
  'emerald-cut-gem': (p) => [
    poly(
      [
        [8.5, 3],
        [15.5, 3],
        [19, 6.5],
        [19, 17.5],
        [15.5, 21],
        [8.5, 21],
        [5, 17.5],
        [5, 6.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10, 7],
        [14, 7],
        [15.5, 8.5],
        [15.5, 15.5],
        [14, 17],
        [10, 17],
        [8.5, 15.5],
        [8.5, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6.75 4.75L9.25 7.75'),
    path('M17.25 4.75L14.75 7.75'),
    path('M6.75 19.25L9.25 16.25'),
    path('M17.25 19.25L14.75 16.25'),
  ],
  'pear-cut-gem': () => [
    path('M12 2.5C14 6 19 10 19 14.5C19 18.4 15.9 21.5 12 21.5S5 18.4 5 14.5C5 10 10 6 12 2.5Z'),
    path('M12 8L15 12.5L14.8 15.5L12 17.5L9.2 15.5L9 12.5Z'),
    path('M12 2.5L12 8M12 17.5L12 21.5M14.8 15.5L17.92 18.27M9.2 15.5L6.08 18.27'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'round-cut-gem': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'emerald-cut-gem': P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'pear-cut-gem': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
}
