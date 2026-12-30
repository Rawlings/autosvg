// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dessert-spoon': 'tools',
  'napkin-ring': 'tools',
  'folded-napkin': 'tools',
  'salt-cellar': 'tools',
  'butter-curler': 'tools',
  'finger-bowl': 'tools',
  'charger-plate': 'tools',
  'sauce-dish': 'tools',
  'crumb-scraper': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'dessert-spoon': (p) => [
    path('M3 17C3 8.5 14 8.5 14 17'),
    path('M3 17L14 17'),
    round(8.5, 9, 2, p),
    path('M18.5 3C16.5 3 16 5.5 16 7S17 10.5 18.5 10.5S21 8.5 21 7S20.5 3 18.5 3z'),
    path('M18.5 10.5L18.5 21'),
  ],
  'napkin-ring': (p) => [
    rect(6, 9, 12, 6, R(2.5, p, 3)),
    path('M8.5 9L5.5 3.5C8 5 10 2.5 12 4C14 2.5 16 5 18.5 3.5L15.5 9'),
    path('M9.5 15L7 20.5L17 20.5L14.5 15'),
    path('M12 4L12 9'),
    path('M12 15L12 20.5'),
  ],
  'folded-napkin': (p) => [
    rect(11, 4, 10, 16, R(2, p, 5)),
    path('M11 14L21 7'),
    path('M11 18L21 11'),
    path('M3 4v3.5C3 10.5 8 10.5 8 7.5V4'),
    path('M5.5 4L5.5 20'),
  ],
  'salt-cellar': (p) => [
    path('M4 14L20 14C20 18.5 17 21 12 21C7 21 4 18.5 4 14Z'),
    path('M7 14C8 9.5 14 9.5 15 14'),
    path('M13 9.5L17.5 4.5'),
    round(19, 4.5, 1.5, p),
  ],
  'butter-curler': (p) => [
    poly(
      [
        [3, 14],
        [17, 14],
        [21, 17],
        [21, 21],
        [3, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M3 17L20.89 17'),
    path('M13 14C17 10 16 6 12.5 6C9.5 6 8.5 10 11 11C13 12 14 9 12.5 8.8'),
    path('M12.5 6L6 3'),
  ],
  'finger-bowl': () => [
    path('M3 12L21 12C21 17 17 20.5 12 20.5C7 20.5 3 17 3 12z'),
    path('M8.5 12V6C8.5 4 11.5 4 11.5 6V12'),
    path('M12.5 12V5C12.5 3 15.5 3 15.5 5V12'),
    path('M7.5 16C9 14.8 10.5 14.8 12 16C13.5 17.2 15 17.2 16.5 16'),
  ],
  'charger-plate': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 5, p),
    dot(12, 5),
    dot(12, 19),
    dot(5, 12),
    dot(19, 12),
  ],
  'sauce-dish': (p) => [
    poly(
      [
        [3, 14],
        [21, 14],
        [18.5, 20],
        [5.5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 3C14 5.8 15 7.2 15 8.5C15 12 9 12 9 8.5C9 7.2 10 5.8 12 3z'),
    path('M7 17C9.5 16 14.5 18 17 17'),
  ],
  'crumb-scraper': () => [
    path('M5 15.5C11 14 15.2 9 17 3L21 4.5C19 12 13 18 5 19.5C2.3 20 2.3 16.2 5 15.5z'),
    dot(14, 20),
    dot(18, 18),
    dot(19, 21),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dessert-spoon': P(5, ['lift'], lift([3, 4], [18.5, 3], 1.2)),
  'napkin-ring': P(5, ['swing'], swing(ALL, [12, 12], 7)),
  'folded-napkin': P(5, ['lift'], lift([1, 2], [16, 12.5], 1)),
  'salt-cellar': P(4, ['rattle'], rattle([2, 3], [13, 9.5], 0.8)),
  'butter-curler': P(4, ['swing'], swing([2, 3], [13, 14], 8)),
  'finger-bowl': P(4, ['press'], press([1, 2], [12, 3.5], 1.2)),
  'charger-plate': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'sauce-dish': P(3, ['lift'], lift(1, [12, 3], 1.2)),
  'crumb-scraper': P(4, ['swing'], swing(0, [4, 17.5], 8)),
}
