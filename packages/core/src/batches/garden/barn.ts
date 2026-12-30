// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  barn: 'garden',
  silo: 'garden',
  windmill: 'garden',
  'water-trough': 'garden',
  'hay-bale': 'garden',
  'seed-bag': 'garden',
  'fertilizer-bag': 'garden',
  'crop-sprayer': 'garden',
  scarecrow: 'garden',
  beehive: 'garden',
}

export const recipes: Record<string, Recipe> = {
  barn: (p) => [
    poly(
      [
        [3, 21],
        [3, 10.5],
        [7, 5],
        [12, 3],
        [17, 5],
        [21, 10.5],
        [21, 21],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(8, 13, 8, 8, 0),
    path('M8 13L16 21'),
    path('M16 13L8 21'),
  ],
  silo: (p) => [
    path('M3.5 20.5V8c0-7 9-7 9 0v12.5z'),
    path('M3.5 8L12.5 8'),
    path('M3.5 14L12.5 14'),
    pline(
      [
        [12.5, 14.5],
        [16.75, 11],
        [21, 14.5],
        [21, 20.5],
        [12.5, 20.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [15.5, 20.5],
        [15.5, 17],
        [18, 17],
        [18, 20.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  windmill: () => [path('M9 21l1.5-10h3L15 21z'), path('M5 4L19 16'), path('M19 4L5 16'), dot(12, 10)],
  'water-trough': () => [
    path('M3 7L21 7L19 14L5 14Z'),
    path('M4.08 10.5C6.5 9.5 8 9.5 9.5 10.5S12.5 11.5 14 10.5S17 9.5 19.92 10.5'),
    path('M6 14L5 17'),
    path('M18 14L19 17'),
  ],
  'hay-bale': (p) => [
    round(9.5, 12, 7, p),
    path('M9.5 12a2 2 0 0 1 4 0 4 4 0 0 1-8 0'),
    path('M9.5 5L15.5 5C19 5 21 8 21 12S19 19 15.5 19L9.5 19'),
  ],
  'seed-bag': () => [
    path('M7 3L17 3L15.5 6.5C18.5 9 20 13 20 17C20 19.5 18.5 21 16 21L8 21C5.5 21 4 19.5 4 17C4 13 5.5 9 8.5 6.5Z'),
    path('M8.5 6.5L15.5 6.5'),
    path('M12 18L12 11'),
    path('M12 15C9.5 15 8.5 13.5 8.5 12C10.5 12 12 13 12 15Z'),
    path('M12 15C14.5 15 15.5 13.5 15.5 12C13.5 12 12 13 12 15Z'),
  ],
  'fertilizer-bag': (p) => [
    poly(
      [
        [5, 4.5],
        [7.3, 3],
        [9.7, 4.5],
        [12, 3],
        [14.3, 4.5],
        [16.7, 3],
        [19, 4.5],
        [18, 7.5],
        [20, 21],
        [4, 21],
        [6, 7.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M6 7.5L18 7.5'),
    path('M8.5 17.5C8 13.5 10.5 11 16 11C16.5 15.5 13.5 18.5 8.5 17.5z'),
    path('M7.5 18.5L12.5 14.5'),
  ],
  'crop-sprayer': () => [
    path('M5 10c0-2 1.5-3 3-3h2c1.5 0 3 1 3 3v9.5c0 .8-.7 1.5-1.5 1.5h-5c-.8 0-1.5-.7-1.5-1.5z'),
    path('M7.5 7V4.5h3V7'),
    path('M5 10.5C2 11.5 2 17.5 5 18.5M13 18.5C15 20 16.5 19 16.5 16.5'),
    path('M15.3 19L19.2 8M16.5 16.5L18.5 17.2'),
    path('M19 5.8L18.6 3.3M20.4 6.8L21.6 5M20.6 9.2L21.5 10.9'),
    path('M9 11.5C10.3 13.2 11 14.3 11 15.2A2 2 0 0 1 7 15.2C7 14.3 7.7 13.2 9 11.5Z'),
  ],
  scarecrow: (p) => [
    round(12, 9, 2.5, p),
    path('M7 6.5L17 6.5'),
    path('M9.5 6.5L10.5 3L13.5 3L14.5 6.5'),
    path('M3 11.5L21 11.5'),
    path('M9.5 11.5L8 18L16 18L14.5 11.5'),
    path('M12 18L12 21.5'),
  ],
  beehive: () => [
    path('M12 3c5 0 8 7 8 18H4C4 10 7 3 12 3z'),
    path('M5.78 9L18.22 9'),
    path('M4.34 15L19.66 15'),
    path('M10 21L10 19.5C10 18.4 10.9 17.5 12 17.5S14 18.4 14 19.5L14 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  barn: P(4, ['pop'], pop(ALL, [12, 21], 0.08)),
  silo: P(5, ['pop'], pop(ALL, [12.25, 20.5], 0.08)),
  windmill: P(4, ['swing'], swing([1, 2], [12, 10], 30)),
  'water-trough': P(4, ['rattle'], rattle(ALL, [12, 17], 0.8)),
  'hay-bale': P(3, ['rattle'], rattle(ALL, [11.75, 19], 0.8)),
  'seed-bag': P(5, ['pop'], pop(ALL, [12, 21], 0.1)),
  'fertilizer-bag': P(4, ['pop'], pop(ALL, [12, 12.05], 0.08)),
  'crop-sprayer': P(6, ['press'], press(3, [15.3, 19], 0.9)),
  scarecrow: P(6, ['swing'], swing(ALL, [12, 21.5], 7)),
  beehive: P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
