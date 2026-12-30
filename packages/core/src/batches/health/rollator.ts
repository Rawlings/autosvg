// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  rollator: 'health',
  'walking-stick': 'health',
  'quad-cane': 'health',
  'reacher-grabber': 'health',
  'long-shoehorn': 'health',
  'sock-aid': 'health',
  'button-hook': 'health',
  'dressing-stick': 'health',
  'stair-lift': 'health',
}

export const recipes: Record<string, Recipe> = {
  rollator: (p) => [
    pline(
      [
        [4.5, 3.5],
        [8, 3.5],
        [10, 9],
        [17.07, 16.68],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8.56 5.05L5.5 16.5'),
    rect(6.5, 9, 9, 2, R(1, p, 1)),
    round(5, 19, 2.5, p),
    round(18, 19, 2.5, p),
  ],
  'walking-stick': () => [path('M7 9.5L7 8C7 5.5 9 3.5 11.5 3.5S16 5.5 16 8L16 21'), path('M14.5 21L17.5 21')],
  'quad-cane': (p) => [
    path('M7 6.5L7 5A2 2 0 0 1 9 3L12 3L12 17'),
    pline(
      [
        [7, 21.5],
        [7, 17],
        [17, 17],
        [17, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M12 17L12 21.5'),
  ],
  'reacher-grabber': () => [
    path('M17.5 7L8.5 16'),
    path('M16 5.5L18.5 3C19.5 2 21.5 4 20.5 5L19 6.5L19.5 11C19.5 12.5 17.5 13 17 11.5L16 8Z'),
    path('M8.5 16C5.5 15 3.5 16 3 19'),
    path('M8.5 16C9.5 19 8.5 21 5.5 21.5'),
  ],
  'long-shoehorn': () => [
    path(
      'M18.11 4.72C18.87 5.37 18.81 6.22 17.97 7.22L13.79 12.2C12.51 13.73 12.43 16.93 10.5 19.23C9.22 20.76 7.43 20.56 5.89 19.28S3.86 16.26 5.14 14.73C7.07 12.43 10.21 11.8 11.49 10.27L15.67 5.29C16.51 4.29 17.34 4.08 18.11 4.72Z',
    ),
    path('M10.71 13.53L8.14 16.6'),
  ],
  'sock-aid': (p) => [
    path('M8.5 9L15.5 9L15.5 15.5C17.5 16.5 19 17.5 19 19C19 20.5 17.5 21.5 16 21.5C13 21.5 8.5 19.5 8.5 16.5Z'),
    path('M8.5 9L5.5 5'),
    path('M15.5 9L18.5 5'),
    round(4.5, 4, 1.5, p),
    round(19.5, 4, 1.5, p),
  ],
  'button-hook': (p) => [
    path('M13 11L17 3.5C18 2 21.5 4 20.5 5.5L16 12.5C15 14 12 12.2 13 11Z'),
    path('M14 11.5L8.5 17.5C6.5 19.5 4 20 3.5 18.5S4.5 16 6.5 17'),
    round(17, 18, 3.5, p),
    dot(16, 18),
    dot(18, 18),
  ],
  'dressing-stick': () => [
    path('M7 18L19 6'),
    path('M19 6C21 4 20 2 18 2.5S16 5.5 18 7'),
    path('M7 18C5 20 3 19 3.5 17'),
    path('M7 18C7 21 10 22 11 20.5'),
  ],
  'stair-lift': (p) => [
    pline(
      [
        [2.5, 21.5],
        [9, 21.5],
        [9, 17.5],
        [15, 17.5],
        [15, 13.5],
        [21.5, 13.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M3 18.5L21 7.5'),
    pline(
      [
        [5, 3],
        [5, 9],
        [9.5, 9],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9.5 9L9.5 12L12.81 12'),
    round(10, 4, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  rollator: P(5, ['press'], press([0, 1, 2], [10.79, 16.68], 0.8)),
  'walking-stick': P(2, ['swing'], swing(ALL, [12.25, 21], 8)),
  'quad-cane': P(3, ['press'], press(ALL, [12, 21.5], 1)),
  'reacher-grabber': P(4, ['press'], press([2, 3], [5.94, 18.56], 1)),
  'long-shoehorn': P(2, ['swing'], swing(ALL, [11.52, 12.33], 8)),
  'sock-aid': P(5, ['lift'], lift(ALL, [12, 2.5], 1)),
  'button-hook': P(5, ['swing'], swing([0, 1], [20.68, 2.97], 6)),
  'dressing-stick': P(4, ['swing'], swing(ALL, [11.76, 11.81], 8)),
  'stair-lift': P(5, ['lift'], lift([2, 3, 4], [8.91, 7.25], 1.2)),
}
