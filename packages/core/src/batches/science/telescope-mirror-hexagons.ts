// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'telescope-mirror-hexagons': 'science',
  'meridian-circle': 'science',
  'nocturnal-dial': 'science',
  'star-wheel': 'science',
}

export const recipes: Record<string, Recipe> = {
  'telescope-mirror-hexagons': (p) => [
    poly(
      [
        [9, 3.25],
        [12, 5],
        [15, 3.25],
        [18, 5],
        [18, 8.5],
        [21, 10.25],
        [21, 13.75],
        [18, 15.5],
        [18, 19],
        [15, 20.75],
        [12, 19],
        [9, 20.75],
        [6, 19],
        [6, 15.5],
        [3, 13.75],
        [3, 10.25],
        [6, 8.5],
        [6, 5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12, 8.5],
        [15, 10.25],
        [15, 13.75],
        [12, 15.5],
        [9, 13.75],
        [9, 10.25],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 5v3.5M15 10.25L18 8.5M15 13.75l3 1.75M12 15.5V19M9 13.75L6 15.5M9 10.25L6 8.5'),
  ],
  'meridian-circle': (p) => [
    path('M16.88 7A6 6 0 0 1 9.42 15.91M7.12 13.99A6 6 0 0 1 14.58 5.09'),
    poly(
      [
        [16.31, 3.02],
        [18.61, 4.95],
        [7.69, 17.98],
        [5.39, 16.05],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3, 21],
        [4, 10.5],
        [6, 10.5],
        [7.5, 21],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [16.5, 21],
        [18, 10.5],
        [20, 10.5],
        [21, 21],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M3 21L21 21'),
  ],
  'nocturnal-dial': (p) => [
    round(12, 10.5, 6, p),
    round(12, 10.5, 1.5, p),
    path('M13.1 9.4L20.5 2.5'),
    rect(10.5, 16.5, 3, 5, R(1.5, p, 1.5)),
    path('M12 4.5L12 2.5M6 10.5L4 10.5M18 10.5L20 10.5M7.8 6.3L6.3 4.8M7.8 14.7L6.3 16.2M16.2 14.7L17.7 16.2'),
  ],
  'star-wheel': (p) => [
    round(12, 12, 9.5, p),
    path('M5.5 13C5.5 10.2 8.4 8 12 8S18.5 10.2 18.5 13S15.6 18 12 18S5.5 15.8 5.5 13Z'),
    path('M10.5 10.5Q10.8 12.7 13 13Q10.8 13.3 10.5 15.5Q10.2 13.3 8 13Q10.2 12.7 10.5 10.5Z'),
    dot(15.5, 11.5),
    dot(14.5, 15),
    dot(12, 5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'telescope-mirror-hexagons': P(3, ['pulse'], pop(ALL, [12, 12], 0.08)),
  'meridian-circle': P(5, ['swing'], swing(1, [12, 10.5], 10)),
  'nocturnal-dial': P(5, ['swing'], swing(2, [12, 10.5], 14)),
  'star-wheel': P(6, ['turn'], swing([1, 2, 3, 4], [12, 13], 20)),
}
