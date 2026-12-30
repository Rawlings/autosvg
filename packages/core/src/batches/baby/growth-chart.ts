// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'growth-chart': 'baby',
  'night-light': 'baby',
  'formula-tin': 'baby',
  'baby-food-jar': 'baby',
  'birth-announcement-card': 'baby',
}

export const recipes: Record<string, Recipe> = {
  'growth-chart': (p) => [
    rect(3.5, 3, 7, 18, R(1.5, p, 3.5)),
    path('M10.5 7L7.5 7'),
    path('M10.5 12L7.5 12'),
    path('M10.5 17L7.5 17'),
    round(17, 10.5, 2.5, p),
    path('M14 21v-3a3 3 0 0 1 6 0v3'),
  ],
  'night-light': (p) => [
    path('M5 14C5 8 7.5 5 12 5S19 8 19 14Z'),
    rect(8, 14, 8, 6, R(1.5, p, 3)),
    path('M2.8 8L4.2 8.8'),
    path('M21.2 8L19.8 8.8'),
    path('M13.5 8.2A2.8 2.8 0 1 0 15.5 13A3.5 3.5 0 0 1 13.5 8.2Z'),
  ],
  'formula-tin': (p) => [
    rect(5, 3, 14, 4, R(1.5, p, 2)),
    path('M6 7L6 19.5C6 20.5 6.5 21 7.5 21L16.5 21C17.5 21 18 20.5 18 19.5L18 7'),
    poly(
      [
        [9.5, 18],
        [9.5, 13],
        [10.8, 11.5],
        [10.8, 10],
        [13.2, 10],
        [13.2, 11.5],
        [14.5, 13],
        [14.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'baby-food-jar': (p) => [
    rect(3.5, 4, 11, 3.5, R(1, p, 1.75)),
    path(
      'M4.5 7.5C3.5 8.5 3 9.5 3 11L3 18.5A2 2 0 0 0 5 20.5L13 20.5A2 2 0 0 0 15 18.5L15 11C15 9.5 14.5 8.5 13.5 7.5',
    ),
    path('M9 17C7.5 16 6.5 15.1 6.5 14A1.3 1.3 0 0 1 9 13.5A1.3 1.3 0 0 1 11.5 14C11.5 15.1 10.5 16 9 17Z'),
    path('M19 3C22 3 22 10 19 10S16 3 19 3Z'),
    path('M19 10L19 21'),
  ],
  'birth-announcement-card': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    round(8.5, 12.5, 4, p),
    path('M8.5 8.5C8 7.2 10 6.5 9.77 8.7'),
    dot(7, 12.5),
    dot(10, 12.5),
    path('M15 10.5L18.5 10.5'),
    path('M15 14.5L17.5 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'growth-chart': P(6, ['lift'], lift([4, 5], [17, 21], 1)),
  'night-light': P(5, ['pop'], pop([0, 4], [12, 14], 0.08), pop([2, 3], [12, 8.4], 0.12)),
  'formula-tin': P(3, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'baby-food-jar': P(5, ['swing'], swing([3, 4], [19, 21], 8)),
  'birth-announcement-card': P(7, ['pop'], pop([1, 2, 3, 4], [8.5, 11.89], 0.1)),
}
