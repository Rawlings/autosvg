// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fried-rice': 'food',
  'egg-tart': 'food',
  'sesame-ball': 'food',
  tanghulu: 'food',
  'scallion-pancake': 'food',
  congee: 'food',
  'tofu-block': 'food',
  'century-egg': 'food',
}

export const recipes: Record<string, Recipe> = {
  'fried-rice': (p) => [
    path('M2.5 12.5L21.5 12.5C20.7 16.5 17 19 12 19S3.3 16.5 2.5 12.5Z'),
    path('M5 12.5C5 8 8 5 12 5S19 8 19 12.5'),
    round(9, 9.5, 1, p),
    poly(
      [
        [13.5, 7.65],
        [15.85, 8.5],
        [15, 10.85],
        [12.65, 10],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    dot(12, 10),
    dot(16.5, 10.5),
  ],
  'egg-tart': () => [
    path(
      'M2.5 11Q3.5 12.7 4.9 11.8Q6.1 13.5 7.5 12.4Q9.3 14 10.5 12.4Q12 13.9 13.5 12.4Q15 14 16.5 12.4Q17.9 13.5 19.1 11.8Q20.5 12.7 21.5 11L19 17C18.8 17.9 18 18.5 17 18.5L7 18.5C6 18.5 5.2 17.9 5 17Z',
    ),
    path('M2.5 11C3 7.8 7 5.5 12 5.5S21 7.8 21.5 11'),
    path('M6.5 10.5C7.3 8.7 9.5 7.7 12 7.7'),
  ],
  'sesame-ball': (p) => [
    round(8.5, 15, 6, p),
    path('M9.11 9.03C9.61 5.31 12 2.93 15.34 2.93C18.78 2.93 21.55 5.7 21.55 9.13C21.55 12.48 19.16 14.86 15.72 15.34'),
    path('M6.27 12.48L7.42 11.71M10.57 13.43L11.52 14.39M6.27 16.3L6.75 17.54M10.09 17.73L11.33 17.25'),
    path('M12.96 6.27L14.2 5.98M17.25 6.75L18.02 7.7M14.87 10.09L16.01 10.85M18.21 11.04L18.49 9.8'),
  ],
  tanghulu: (p) => [
    round(16.5, 7.5, 3.5, p),
    round(12, 12, 3.5, p),
    round(7.5, 16.5, 3.5, p),
    path('M19 5L21 3'),
    path('M5 19L3 21'),
  ],
  'scallion-pancake': () => [
    path(
      'M12 21.25L2.5 6.75Q5 6.25 5.5 4.25Q8 4.75 9 2.75Q10.5 4.25 12 2.75Q13.5 4.25 15 2.75Q16 4.75 18.5 4.25Q19 6.25 21.5 6.75z',
    ),
    path('M5.5 11.25Q8.5 8.25 12 11.25T18.5 11.25'),
    path('M9 16.75Q10.5 15.25 12 16.75T15 16.75'),
    path('M8 6.75Q9.2 5.25 10.2 6.75M13.5 6.75Q14.7 5.25 15.7 6.75M11 13.25Q12.2 11.75 13.2 13.25'),
  ],
  congee: () => [
    path('M3 11L21 11C21 15.5 18 18 15 19L9 19C6 18 3 15.5 3 11Z'),
    path('M16 11L20.5 5.5'),
    path('M8 8C7 6.5 9 5 8 3'),
    path('M12 8C11 6.5 13 5 12 3'),
    path('M9.5 19L9.5 21.5L14.5 21.5L14.5 19'),
  ],
  'tofu-block': (p) => [
    poly(
      [
        [2.5, 9.5],
        [10, 5],
        [21.5, 9],
        [14, 14],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M2.5 9.5L2.5 15L14 19.5L21.5 14.5L21.5 9'),
    path('M14 13.81L14 19.5'),
    path('M6.5 7.2L17.8 11.5'),
  ],
  'century-egg': (p) => [
    path(
      'M8.33 3.67C11.76 3.67 14.2 9.06 14.2 13.47C14.2 17.88 11.76 20.33 8.33 20.33S2.45 17.88 2.45 13.47C2.45 9.06 4.9 3.67 8.33 3.67z',
    ),
    round(8.5, 13.5, 3.5, p),
    round(8.5, 13.5, 1.5, p),
    path('M16.65 6.61C20.08 9.06 21.55 12 21.55 14.94S20.08 20.33 16.65 20.33z'),
    path('M16.65 11.02C19.88 11.02 19.88 16.9 16.65 16.9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fried-rice': P(6, ['toss'], pop([1, 2, 3, 4, 5], [12, 12.5], 0.1)),
  'egg-tart': P(3, ['pop'], pop(ALL, [12, 18.5], 0.1)),
  'sesame-ball': P(4, ['bounce'], lift(ALL, [12.03, 21], 1)),
  tanghulu: P(5, ['rattle'], rattle(ALL, [12, 12], 0.9)),
  'scallion-pancake': P(4, ['bounce'], lift(ALL, [12, 21.25], 1)),
  congee: P(5, ['boil'], ...stagger([2, 3], { x: 0, y: -1.2 })),
  'tofu-block': P(4, ['wobble'], swing(ALL, [12, 19.5], 5)),
  'century-egg': P(5, ['wobble'], swing(ALL, [12, 20.33], 8)),
}
