// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'insulated-screwdriver': 'tools',
  'solder-station': 'tools',
  'desoldering-pump': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'insulated-screwdriver': (p) => [
    poly(
      [
        [2.52, 18.34],
        [9.59, 11.27],
        [13.48, 15.16],
        [6.41, 22.23],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M11.5 13.25L19.5 5.25'),
    path('M18.5 4.25L20.5 6.25'),
    path('M8 2.5L4.5 8L8.5 8L7 12'),
  ],
  'solder-station': (p) => [
    rect(2.5, 12.5, 9.5, 9, R(2, p, 4.5)),
    round(7.5, 17, 2, p),
    poly(
      [
        [18.59, 2.08],
        [22.21, 3.77],
        [18.41, 11.92],
        [14.79, 10.23],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M16.6 11L16 16'),
    poly(
      [
        [13.5, 16],
        [20.5, 16],
        [19, 21.5],
        [15, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'desoldering-pump': (p) => [
    path('M9 2.5L15 2.5'),
    path('M12 2.5L12 6'),
    rect(8.5, 6, 7, 11.5, R(2, p, 3.5)),
    round(12, 10.5, 1.5, p),
    poly(
      [
        [9.5, 17.5],
        [14.5, 17.5],
        [13, 21.5],
        [11, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'insulated-screwdriver': P(4, ['turn'], swing([0, 1, 2], [12, 12.75], 10)),
  'solder-station': P(5, ['lift'], lift([2, 3], [18.5, 9.37], 1.2)),
  'desoldering-pump': P(5, ['press'], press([0, 1], [12, 2.5], 1.5)),
}
