// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spiral-galaxy': 'space',
  nebula: 'space',
  supernova: 'space',
  pulsar: 'space',
  'binary-stars': 'space',
  'star-cluster': 'space',
  'solar-system': 'space',
  'orbit-ellipse': 'space',
  'constellation-dipper': 'space',
}

export const recipes: Record<string, Recipe> = {
  'spiral-galaxy': (p) => [
    round(12, 12, 2, p),
    path('M12.5 8.5C17 8 20 11 19.5 15C19 19 15 21.5 10.5 21'),
    path('M11.5 15.5C7 16 4 13 4.5 9C5 5 9 2.5 13.5 3'),
    dot(19, 5),
    dot(5, 19),
  ],
  nebula: () => [
    path(
      'M6 16.5C3 16.5 2 13 4 11C3 7.5 7 5 9.5 7C10.5 3.5 16 3.5 17 7.5C21 7.5 22.5 12 20 14C21 17.5 17 20 14.5 18C12.5 21 7 20 6 16.5Z',
    ),
    path('M9.5 9.5Q9.8 11.7 12 12Q9.8 12.3 9.5 14.5Q9.2 12.3 7 12Q9.2 11.7 9.5 9.5Z'),
    dot(15.5, 10.5),
    dot(14.5, 15),
  ],
  supernova: (p) => [
    poly(
      [
        [12, 2.5],
        [13, 9],
        [18.5, 4.5],
        [15, 10.5],
        [21.5, 11],
        [15, 13.5],
        [19.5, 19.5],
        [13, 15],
        [12, 21.5],
        [10.5, 15],
        [4.5, 19],
        [9, 13.5],
        [2.5, 10.5],
        [9, 10.5],
        [6, 4.5],
        [11, 9],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  pulsar: (p) => [
    round(12, 12, 3.5, p),
    path('M10.8 8.7L9 2.5M15.3 10.8L13 2.8M13.2 15.3L15 21.5M8.7 13.2L11 21.2'),
    path('M5 7.5C3 10 3 14 5 16.5M19 7.5C21 10 21 14 19 16.5'),
  ],
  'binary-stars': (p) => [
    poly(
      [
        [8, 9.5],
        [9.4, 13],
        [13, 13.3],
        [10.2, 15.6],
        [11.1, 19.3],
        [8, 17.3],
        [4.9, 19.3],
        [5.8, 15.6],
        [3, 13.3],
        [6.6, 13],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17, 3.5],
        [18, 6],
        [20.7, 6.2],
        [18.7, 8],
        [19.3, 10.6],
        [17, 9.2],
        [14.7, 10.6],
        [15.3, 8],
        [13.3, 6.2],
        [16, 6],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    path('M4 8C5.5 5 8.2 3.5 11 3.5'),
    path('M20 14C19 17.5 17 19.5 13.5 20.5'),
  ],
  'star-cluster': (p) => [
    path('M12 8Q12.7 12.3 17 13Q12.7 13.7 12 18Q11.3 13.7 7 13Q11.3 12.3 12 8Z'),
    round(6, 7, 1.5, p),
    round(17.5, 8, 1, p),
    round(17, 19, 1.5, p),
    round(6.5, 18.5, 1, p),
    dot(12, 4),
    dot(21, 13.5),
    dot(3, 12.5),
  ],
  'solar-system': (p) => [
    round(12, 12, 2.5, p),
    path('M17.36 9.23A6 6 0 1 1 15.33 7.06'),
    path('M3.08 15.31A9.5 9.5 0 1 1 4.56 17.89'),
    round(16.5, 8, 1.5, p),
    round(4, 16.5, 1.5, p),
  ],
  'orbit-ellipse': (p) => [
    path('M2.5 12C2.5 8.7 6.8 6 12 6S21.5 8.7 21.5 12S17.2 18 12 18S2.5 15.3 2.5 12Z'),
    round(8, 12, 2.5, p),
    round(19, 7.5, 1.5, p),
  ],
  'constellation-dipper': (p) => [
    path('M4.21 5.29L8 7L11 10.5L14 13L14.5 19L20 19.5L20.5 12.5L14 13'),
    round(3.5, 6, 1, p),
    round(20.5, 12.5, 1, p),
    round(14.5, 19, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spiral-galaxy': P(5, ['spin'], swing(ALL, [12, 12], 30)),
  nebula: P(4, ['billow'], pop(ALL, [12.09, 12.11], 0.08)),
  supernova: P(1, ['burst'], pop(ALL, [12.02, 12.34], 0.1)),
  pulsar: P(3, ['pulse'], pop(1, [12, 12], 0.08)),
  'binary-stars': P(4, ['orbit'], swing(ALL, [12.02, 12], 30)),
  'star-cluster': P(8, ['twinkle'], pop(0, [12, 13], 0.1)),
  'solar-system': P(5, ['orbit'], swing([3, 4], [12, 12], 20)),
  'orbit-ellipse': P(3, ['orbit'], swing(2, [12, 12], 20)),
  'constellation-dipper': P(4, ['twinkle'], pop(1, [3.5, 6], 0.2)),
}
