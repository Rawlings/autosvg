// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ejection-seat': 'transport',
  'flight-yoke': 'transport',
  'throttle-lever': 'transport',
  'rudder-pedals': 'transport',
  'attitude-indicator': 'transport',
  'altitude-dial': 'transport',
  'airplane-wing': 'transport',
  'airplane-tail': 'transport',
  winglet: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'ejection-seat': (p) => [
    path('M6 3H9.5L11 10.5H17V14H7.5z'),
    path('M15 3.91L15 7.5'),
    pline(
      [
        [13, 5.5],
        [15, 3.5],
        [17, 5.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 17L8 21'),
    path('M12.5 17V21.5'),
    path('M16 17L17 21'),
  ],
  'flight-yoke': (p) => [
    path('M6 3.5C3.5 3.5 3 5 3 7L3 10C3 12.5 4.5 14 7 14L17 14C19.5 14 21 12.5 21 10L21 7C21 5 20.5 3.5 18 3.5'),
    path('M6 8L6 3.5'),
    path('M18 8L18 3.5'),
    round(12, 10, 2, p),
    rect(10.5, 14, 3, 6.5, R(0.5, p, 1.5)),
  ],
  'throttle-lever': (p) => [
    rect(3.5, 15.5, 17, 5.5, R(2, p, 2.75)),
    path('M8.5 15.5L8.5 7'),
    rect(6, 3.5, 5, 3.5, R(1.5, p, 1.75)),
    path('M15.5 15.5L15.5 11'),
    rect(13, 7.5, 5, 3.5, R(1.5, p, 1.75)),
  ],
  'rudder-pedals': (p) => [
    poly(
      [
        [4, 3.5],
        [10, 3.5],
        [9.5, 13],
        [4.5, 13],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [14, 3.5],
        [20, 3.5],
        [19.5, 13],
        [14.5, 13],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M6 7L8 7'),
    path('M6 9.5L8 9.5'),
    path('M16 7L18 7'),
    path('M16 9.5L18 9.5'),
    pline(
      [
        [7, 13],
        [7, 19],
        [17, 19],
        [17, 13],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12 19L12 21.5'),
  ],
  'attitude-indicator': (p) => [
    round(12, 12, 9.5, p),
    path('M2.5 12L8 12'),
    path('M16 12L21.5 12'),
    path('M7 12L10 12L12 14L14 12L17 12'),
    path('M9.5 7.5L14.5 7.5'),
    path('M9 17L15 17'),
  ],
  'altitude-dial': (p) => [
    round(12, 12, 9.5, p),
    path('M12 2.5L12 5'),
    path('M2.5 12L5 12'),
    path('M19 12L21.5 12'),
    rect(9, 14.5, 6, 3.5, R(0.5, p, 1.75)),
    path('M11.65 10.65L16 7'),
    dot(12, 11),
  ],
  'airplane-wing': (p) => [
    poly(
      [
        [3, 6],
        [3, 13],
        [21.5, 18],
        [21.5, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M8 14.3L8 11.5'),
    rect(7.5, 14.5, 6, 3.5, R(1.5, p, 1.75)),
    path('M3 2.5L3 21.5'),
  ],
  'airplane-tail': (p) => [
    path(
      'M3 18C3 16.5 4.5 15.5 6 15.5L12 15.5L16 4.5L20 4.5L19 15.5L21.5 16.5C21 18.5 19 20 17 20L8 20C5 20 3 19.5 3 18Z',
    ),
    path('M14 17.5L21 17.5'),
    round(7, 18, 1, p),
  ],
  winglet: () => [path('M2.5 16.5L15 13.5C17 13 18 11.5 18.5 9.5L20 3.5H21.5V16C21.5 17 20.8 17.6 19.5 17.8L2.5 20z')],
}

export const poses: Record<string, PoseSpec> = {
  'ejection-seat': P(6, ['lift'], lift(ALL, [11.5, 21.5], 1.2)),
  'flight-yoke': P(5, ['swing'], swing(ALL, [12, 10], 20)),
  'throttle-lever': P(5, ['swing'], swing([1, 2], [8.5, 17.5], -12), swing([3, 4], [15.5, 17.5], 12)),
  'rudder-pedals': P(8, ['press'], press([0, 2, 3], [7, 3.5], -1), press([1, 4, 5], [17, 3.5], 1)),
  'attitude-indicator': P(6, ['swing'], swing(3, [12, 12], 20)),
  'altitude-dial': P(7, ['swing'], swing(5, [12, 11], -60)),
  'airplane-wing': P(4, ['lift'], lift([0, 1, 2], [3, 12.32], -1)),
  'airplane-tail': P(3, ['lift'], lift(ALL, [12.25, 12.25], 1)),
  winglet: P(1, ['lift'], lift(ALL, [2.5, 11.75], -1)),
}
