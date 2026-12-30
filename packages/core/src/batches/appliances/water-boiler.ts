// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'water-boiler': 'appliances',
  'blender-jar': 'appliances',
  'ice-maker': 'appliances',
  'coffee-urn': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'water-boiler': (p) => [
    rect(8, 6, 12, 15, R(2.5, p, 6)),
    path('M8.73 6.73C9 4 11 3 14 3C17 3 19 4 19.27 6.73'),
    pline(
      [
        [8, 11],
        [4.5, 11],
        [4.5, 13.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(14, 16, 2.5, p),
    path('M12 9.5L16 9.5'),
  ],
  'blender-jar': (p) => [
    poly(
      [
        [5, 5.5],
        [15.5, 5.5],
        [14, 21.5],
        [6.5, 21.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    rect(6, 2.5, 8.5, 3, R(1, p, 1.5)),
    path('M15.26 8.02C20 7.5 19.5 14 14.65 14.51'),
    path('M7.5 19L13 17'),
    path('M8 9.5L10.5 9.5'),
    path('M8.2 12.5L10.7 12.5'),
  ],
  'ice-maker': (p) => [
    rect(3.5, 4, 17, 17, R(2.5, p, 8.5)),
    path('M3.5 9L20.5 9'),
    poly(
      [
        [6.68, 13.38],
        [10.62, 12.68],
        [11.32, 16.62],
        [7.38, 17.32],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [13.59, 12.05],
        [17.45, 13.09],
        [16.41, 16.95],
        [12.55, 15.91],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7 6.5L10 6.5'),
    dot(16.5, 6.5),
  ],
  'coffee-urn': (p) => [
    rect(6.5, 5, 11, 13, R(2, p, 5.5)),
    path('M7.61 5.21C8 3.5 10 2.5 12 2.5C14 2.5 16 3.5 16.39 5.21'),
    path('M6.5 9C3 8.5 3 13.5 6.5 13'),
    path('M17.5 9C21 8.5 21 13.5 17.5 13'),
    round(12, 13, 1.5, p),
    path('M12 14.5L12 16.5'),
    path('M8.5 18L7 21.5'),
    path('M15.5 18L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'water-boiler': P(5, ['press'], press(1, [14, 6.73], 0.8)),
  'blender-jar': P(6, ['rattle'], rattle(ALL, [11.88, 12], 0.8)),
  'ice-maker': P(6, ['rattle'], rattle([2, 3], [12.03, 14.72], 0.8)),
  'coffee-urn': P(8, ['lift'], lift(1, [12, 5.21], 1)),
}
