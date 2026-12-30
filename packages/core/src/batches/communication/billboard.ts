// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  billboard: 'communication',
  'brochure-fold': 'communication',
  'leaflet-stack': 'communication',
  magazine: 'communication',
  'catalog-book': 'communication',
}

export const recipes: Record<string, Recipe> = {
  billboard: (p) => [
    rect(2.5, 3.5, 19, 12, R(2, p, 6)),
    path('M7 15.5L7 21'),
    path('M17 15.5L17 21'),
    path('M6.5 8L14 8'),
    path('M6.5 11.5L11 11.5'),
  ],
  'brochure-fold': (p) => [
    rect(8, 3, 8, 18, R(1, p, 4)),
    pline(
      [
        [8.11, 3.55],
        [2.5, 5.5],
        [2.5, 18.5],
        [8.11, 20.45],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [15.89, 3.55],
        [21.5, 5.5],
        [21.5, 18.5],
        [15.89, 20.45],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(10.5, 6, 3, 5, R(0.5, p, 1.5)),
    path('M10.5 14L13.5 14'),
    path('M10.5 17L13.5 17'),
  ],
  'leaflet-stack': (p) => [
    rect(3, 7.5, 12, 14, R(2, p, 6)),
    pline(
      [
        [7, 5],
        [18, 5],
        [18, 18.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [10, 2.5],
        [21, 2.5],
        [21, 15.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    rect(6, 10.5, 6, 4.5, R(1, p, 2.25)),
    path('M6 18L12 18'),
  ],
  magazine: (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M7.5 2.5L7.5 21.5'),
    path('M10.5 6L17 6'),
    round(14, 12, 2.5, p),
    path('M10 21.5c0-3 1.6-4.5 3.8-4.5s3.7 1.5 3.7 4.5'),
  ],
  'catalog-book': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M7.5 2.5L7.5 21.5'),
    path('M10.5 6h2.5v2.5h-2.5zM15 6h2.5v2.5H15z'),
    path('M10.5 11.5h2.5V14h-2.5zM15 11.5h2.5V14H15z'),
    path('M10.5 18L17.5 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  billboard: P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'brochure-fold': P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'leaflet-stack': P(5, ['lift'], lift(2, [15.5, 9], 1)),
  magazine: P(5, ['press'], press(ALL, [12, 21.5], 0.8)),
  'catalog-book': P(5, ['pop'], pop([2, 3], [14, 10], 0.12)),
}
