// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, pulse, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  glacier: 'science',
  iceberg: 'science',
  geyser: 'science',
  'lava-flow': 'science',
  crater: 'science',
  sinkhole: 'science',
  'sand-dune': 'science',
  'hoodoo-rock': 'science',
  'basalt-column': 'science',
}

export const recipes: Record<string, Recipe> = {
  glacier: (p) => [
    pline(
      [
        [2.5, 16],
        [8.5, 3.5],
        [12, 7.5],
        [15.5, 2.5],
        [21.5, 16],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M10.61 5.91C12 9.5 6.5 11 6 16'),
    path('M13.5 5.5C12.5 9.5 18 11.5 18.5 16'),
    path('M2.5 16L21.5 16'),
    path('M2.5 19.5C4.1 18.3 5.7 18.3 7.3 19.5S10.5 20.7 12 19.5S15.2 18.3 16.7 19.5S19.9 20.7 21.5 19.5'),
  ],
  iceberg: (p) => [
    pline(
      [
        [6.5, 10.5],
        [9, 5],
        [11, 7.5],
        [13.5, 2.5],
        [18, 10.5],
      ],
      [0, 0.8, 0.8, 0.8, 0],
      p,
    ),
    path('M2.5 10.5L21.5 10.5'),
    path('M6 10.5L3.5 15L6.5 20L11.5 21.5L18 19.5L20.5 14.5L18 10.5'),
  ],
  geyser: (p) => [
    pline(
      [
        [2.5, 20.5],
        [6.5, 20.5],
        [9.5, 17],
        [14.5, 17],
        [17.5, 20.5],
        [21.5, 20.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M12 17L12 2.5'),
    path('M10 17C10 11 9 6.5 6.5 6.5S4 9 4 11.5'),
    path('M14 17C14 11 15 6.5 17.5 6.5S20 9 20 11.5'),
  ],
  'lava-flow': () => [
    path('M2.5 20.5L8.5 8L15.5 8L21.5 20.5Z'),
    path(
      'M9.8 8L9.8 12C9.8 13.7 12.2 13.7 12.2 12L12.2 10.5C12.2 9.7 13.5 10 13.5 11.5L13.5 16C13.5 18 16.3 18 16.3 16L15.5 8',
    ),
    dot(9.5, 3.5),
    dot(14.5, 4),
  ],
  crater: (p) => [
    path('M5 14.5C5 13 8.1 11.7 12 11.7S19 13 19 14.5S15.9 17.3 12 17.3S5 16 5 14.5Z'),
    path('M5 14.5L2.5 20.5L21.5 20.5L19 14.5'),
    round(17, 5, 2.5, p),
    path('M14.68 5.93L11 8.5'),
    path('M14 3L10.5 4.5'),
  ],
  sinkhole: (p) => [
    pline(
      [
        [2.5, 12.5],
        [6.5, 12.5],
        [8, 17.5],
        [10, 20],
        [14, 20],
        [16, 17.5],
        [17.5, 12.5],
        [21.5, 12.5],
      ],
      [0, 1, 1, 1, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [7.87, 6.63],
        [13.55, 3.74],
        [16.43, 9.42],
      ],
      [0, 0.8, 0],
      p,
    ),
    pline(
      [
        [9.45, 5.83],
        [7.76, 11.85],
        [13.46, 13.71],
        [15.63, 7.84],
      ],
      [0, 0.8, 0.8, 0],
      p,
    ),
    path('M2.5 17L4.5 17'),
    path('M19.5 17L21.5 17'),
  ],
  'sand-dune': (p) => [
    path('M2.5 17C5.5 15.5 8.5 9.5 12.5 9.5C16 9.5 18.5 15 21.5 17'),
    path('M12.5 9.5C14.5 12 10 13.5 11 17'),
    path('M2.5 20.5C5.5 19.5 7.5 18.5 11 18.5S18 20.5 21.5 20.5'),
    round(18, 6, 2.5, p),
  ],
  'hoodoo-rock': (p) => [
    poly(
      [
        [5.5, 8.5],
        [7, 4],
        [11.5, 3],
        [17, 4.5],
        [18.5, 8.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M9.5 8.5C11 10.5 11 12 9.5 14S8 18 7.5 20.5'),
    path('M14.5 8.5C13.5 10.5 14 12 15 14S16.5 18 17 20.5'),
    path('M3 20.5L21 20.5'),
  ],
  'basalt-column': () => [
    path('M3 11L4.5 9L7.5 9L9 11L7.5 13L4.5 13Z'),
    path('M9 6L10.5 4L13.5 4L15 6L13.5 8L10.5 8Z'),
    path('M15 13L16.5 11L19.5 11L21 13L19.5 15L16.5 15Z'),
    path('M3 11L3 20.5L21 20.5L21 13'),
    path('M9 6L9 20.5'),
    path('M15 6L15 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  glacier: P(5, ['lift'], ...stagger([1, 2], { x: 0, y: 1 })),
  iceberg: P(3, ['rattle'], lift(0, [12.25, 6.95], 1), on(2, [12, 16], pulse(1, { t: 0.2, w: 0.8, y: 0.8 }))),
  geyser: P(4, ['lift'], lift(1, [12, 17], 1.2), on([2, 3], [12, 17], pulse(1, { t: 0.2, w: 0.8, s: 0.06 }))),
  'lava-flow': P(4, ['pop'], pop([2, 3], [12, 4.5], 0.2), lift(1, [13.05, 8], 1)),
  crater: P(5, ['lift'], ...stagger([2, 3, 4], { x: -1, y: 1 })),
  sinkhole: P(
    5,
    ['lift'],
    on([1, 2], [12.15, 8.76], pulse(1, { t: 0.1, w: 0.9, y: 1.5, r: 8 })),
    on([3, 4], [12, 17], pulse(1, { t: 0.3, w: 0.7, y: -0.8 })),
  ),
  'sand-dune': P(4, ['lift'], lift(3, [18, 6], 1)),
  'hoodoo-rock': P(
    4,
    ['rattle'],
    swing(0, [12, 8.5], 6),
    on([1, 2], [12.25, 20.5], pulse(1, { t: 0.2, w: 0.8, s: 0.02 })),
  ),
  'basalt-column': P(6, ['lift'], ...stagger([0, 1, 2], { x: 0, y: -0.8 })),
}
