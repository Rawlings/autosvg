// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'iron-appliance': 'home',
  'ironing-board': 'home',
  'laundry-basket': 'home',
  'clothes-dryer': 'home',
  'clothes-peg': 'home',
  'shower-head': 'home',
  toilet: 'home',
  'toilet-paper': 'home',
  'bathroom-sink': 'home',
  curtains: 'home',
}

export const recipes: Record<string, Recipe> = {
  'iron-appliance': () => [
    path('M3 19C3.5 13.5 8 11 13 11H20C20.6 11 21 11.4 21 12V19Z'),
    path('M9 11.7C9 7 11 6 14 6H16.5C18.8 6 20 7.5 20 11'),
    dot(12.5, 15.5),
    dot(16.5, 15.5),
  ],
  'ironing-board': () => [
    path('M2.5 7C5 5 8 5 9 5L21.5 5L21.5 9L9 9C7 9 4.5 9 2.5 7Z'),
    path('M8.5 9L17 19'),
    path('M17 9L8.5 19'),
  ],
  'laundry-basket': (p) => [
    poly(
      [
        [4, 9.5],
        [20, 9.5],
        [18, 19],
        [6, 19],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M3 9.5L21 9.5'),
    path('M9.5 12.5L9.5 16'),
    path('M14.5 12.5L14.5 16'),
    path('M7 9.5C6.5 5 10.5 4 12.5 6.5C14 4 18 5 17 9.5'),
  ],
  'clothes-dryer': (p) => [
    rect(4, 3, 16, 18, R(2.5, p, 8)),
    path('M4 8L20 8'),
    round(12, 14.5, 4.5, p),
    path('M10.5 12.8C9.5 14 11.5 15 10.5 16.2'),
    path('M13.5 12.8C12.5 14 14.5 15 13.5 16.2'),
    dot(7, 5.5),
  ],
  'clothes-peg': (p) => [
    poly(
      [
        [12.06, 2.75],
        [14.54, 4.51],
        [10.29, 13.71],
        [4.28, 19.72],
        [2.87, 18.3],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    poly(
      [
        [21.25, 11.94],
        [19.49, 9.46],
        [10.29, 13.71],
        [4.28, 19.72],
        [5.7, 21.13],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    round(11, 13, 3.5, p),
    dot(11, 13),
  ],
  'shower-head': () => [
    path('M5 20.5L5 7C5 2 14.5 2 14.5 6.5'),
    path('M10 11C10 5 19 5 19 11Z'),
    path('M11.5 14L11 16.5'),
    path('M14.5 14L14.5 18'),
    path('M17.5 14L18 16.5'),
  ],
  toilet: (p) => [
    rect(4, 3, 5.5, 9, R(1.5, p, 2.75)),
    path('M4 12H20C20 15.5 17 18 13 18L14 21H7L8 17C5.5 16 4 14.5 4 12Z'),
  ],
  'toilet-paper': () => [
    path('M7 4C9.2 4 11 6.7 11 10S9.2 16 7 16S3 13.3 3 10S4.8 4 7 4Z'),
    path('M7 4H17C19.2 4 21 6.7 21 10V20.5H11V10'),
    dot(7, 10),
  ],
  'bathroom-sink': () => [
    path('M3 11.5H21C21 15 17 16.5 12 16.5S3 15 3 11.5Z'),
    path('M9.99 16.41L9 21L15 21L14.01 16.41'),
    path('M12 11.5V6C12 3 17 3 17 6.5'),
    path('M7 8L7 11.5'),
  ],
  curtains: () => [
    path('M3 3.5L21 3.5'),
    path('M4.5 3.5H10.5C10.5 9 8.5 11.5 7 13.5C8.5 15.5 9.5 17.5 10 21H4.5Z'),
    path('M19.5 3.5H13.5C13.5 9 15.5 11.5 17 13.5C15.5 15.5 14.5 17.5 14 21H19.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'iron-appliance': P(4, ['lift'], lift(ALL, [12, 19], 1)),
  'ironing-board': P(3, ['press'], press(ALL, [12, 19], 0.8)),
  'laundry-basket': P(5, ['pop'], pop(4, [12.06, 9.5], 0.12)),
  'clothes-dryer': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'clothes-peg': P(4, ['press'], press(0, [8.7, 11.25], 0.6), press(1, [12.75, 15.3], -0.6)),
  'shower-head': P(5, ['lift'], lift([2, 3, 4], [14.5, 14], 1)),
  toilet: P(2, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'toilet-paper': P(3, ['rattle'], rattle(ALL, [12, 4], 0.8)),
  'bathroom-sink': P(4, ['press'], press(ALL, [12, 21], 0.8)),
  curtains: P(3, ['swing'], swing([1, 2], [12, 3.5], 4)),
}
