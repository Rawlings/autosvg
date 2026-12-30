// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'underarm-crutch': 'health',
  'forearm-crutch': 'health',
  'walking-frame': 'health',
  'orthotic-insole': 'health',
}

export const recipes: Record<string, Recipe> = {
  'underarm-crutch': (p) => [
    rect(7, 2.5, 10, 3, R(1.5, p, 1.5)),
    pline(
      [
        [8.5, 5.5],
        [9.8, 15],
        [12, 17.5],
        [14.2, 15],
        [15.5, 5.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M9.2 10.5L14.8 10.5'),
    path('M12 16.99L12 21.5'),
    path('M10.5 21.5L13.5 21.5'),
  ],
  'forearm-crutch': (p) => [
    path('M12.5 3C6 1.5 5 10 12.5 8'),
    pline(
      [
        [7.5, 7],
        [10, 12.5],
        [10, 21],
      ],
      [0, 2, 0],
      p,
    ),
    rect(10, 11.5, 6.5, 2.5, R(1.25, p, 1.25)),
    path('M8 21L12 21'),
  ],
  'walking-frame': (p) => [
    pline(
      [
        [3, 21.5],
        [4, 10],
        [9.5, 10],
        [10.5, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [13.5, 17.5],
        [14.5, 3.5],
        [20, 3.5],
        [21, 17.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M9.02 10.53L14.6 4.55'),
    path('M10 15.5L14 11.5'),
  ],
  'orthotic-insole': (p) => [
    path(
      'M12.5 2.5C16.5 2.5 18 5.5 17.5 9.5C17.1 12.5 15.5 14 15.7 17C15.9 20 14 21.5 11.5 21.5S7.3 19.7 7.5 17C7.7 14.5 8.5 13.5 8.3 11S6 8.5 6.5 6.5C7.2 4 9.5 2.5 12.5 2.5Z',
    ),
    round(11.5, 17, 2, p),
    path('M9 8C11.5 8.5 13.5 10 14 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'underarm-crutch': P(5, ['swing'], swing(ALL, [12, 21.5], 8)),
  'forearm-crutch': P(4, ['swing'], swing(ALL, [11.87, 21], 8)),
  'walking-frame': P(4, ['step'], lift(ALL, [12, 21.5], 1)),
  'orthotic-insole': P(3, ['press'], press(ALL, [12.01, 21.5], 0.8)),
}
