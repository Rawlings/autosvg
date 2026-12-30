// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fuel-nozzle': 'transport',
  'ev-connector': 'transport',
  'parking-meter': 'transport',
  'parking-barrier': 'transport',
  'toll-booth': 'transport',
  'road-sign': 'transport',
  'yield-sign': 'transport',
  'crossing-sign': 'transport',
  'no-parking-sign': 'transport',
  crosswalk: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'fuel-nozzle': (p) => [
    poly(
      [
        [9, 5],
        [16, 5],
        [20.5, 9],
        [20.5, 19],
        [16.5, 19],
        [16.5, 11],
        [9, 11],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [9, 8],
        [6, 8],
        [3, 12.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [10, 11],
        [10, 15],
        [16.5, 15],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 11L14.5 13'),
  ],
  'ev-connector': (p) => [
    round(11, 9.5, 6.5, p),
    dot(9, 8),
    dot(13, 8),
    dot(11, 12),
    path('M11 16L11 18C11 20 12.5 21.5 14.5 21.5L16.5 21.5C18.5 21.5 20 20 20 18L20 4.5'),
  ],
  'parking-meter': () => [
    path(
      'M6.5 11L6.5 8.5C6.5 5 9 2.5 12 2.5S17.5 5 17.5 8.5L17.5 11C17.5 13 16.5 14 14.5 14L9.5 14C7.5 14 6.5 13 6.5 11Z',
    ),
    path('M9 8L15 8'),
    dot(12, 11),
    path('M12 14L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'parking-barrier': (p) => [
    pline(
      [
        [3, 19],
        [3, 5],
        [7.5, 5],
        [7.5, 19],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    poly(
      [
        [7.5, 6],
        [21, 6],
        [21, 9.5],
        [7.5, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10.5 9.5L13.5 6'),
    path('M15 9.5L18 6'),
    path('M3 19L21 19'),
  ],
  'toll-booth': (p) => [
    rect(3.5, 9, 8, 12, R(1, p, 4)),
    pline(
      [
        [2.5, 9],
        [4.5, 4],
        [10.5, 4],
        [12.5, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(5.5, 11.5, 4, 4, R(0.5, p, 2)),
    path('M11.5 15L21.5 15'),
    path('M15 13.5L17 16.5M18.5 13.5L20.5 16.5'),
  ],
  'road-sign': (p) => [
    poly(
      [
        [4, 3.5],
        [17, 3.5],
        [21, 7.5],
        [17, 11.5],
        [4, 11.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 11.5L12 21'),
    path('M8 21L16 21'),
    path('M7.5 7.5L14.5 7.5'),
  ],
  'yield-sign': (p) => [
    poly(
      [
        [2.5, 5],
        [21.5, 5],
        [12, 22],
      ],
      [2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [7.5, 8.5],
        [16.5, 8.5],
        [12, 16.5],
      ],
      [1, 1, 1],
      p,
    ),
  ],
  'crossing-sign': (p) => [
    poly(
      [
        [12, 2.5],
        [20.5, 11],
        [12, 19.5],
        [3.5, 11],
      ],
      [2, 2, 2, 2],
      p,
    ),
    round(12.5, 7, 1, p),
    path('M9.5 11.5L11.5 9.5L13 11.5L15 12'),
    path('M11.3 15L12.5 12.3L13.5 15'),
    path('M11.5 9.5L12.5 12.3'),
    path('M12 18.67L12 21.5'),
  ],
  'no-parking-sign': (p) => [
    round(12, 12, 9.5, p),
    path('M9.5 17L9.5 7'),
    path('M9.5 7C16.5 6.5 16.5 13.5 9.5 13'),
    path('M5.3 5.3L18.7 18.7'),
  ],
  crosswalk: (p) => [
    path('M2.5 3L2.5 21'),
    path('M21.5 3L21.5 21'),
    rect(6, 4, 12, 3, R(0.5, p, 1.5)),
    rect(6, 10.5, 12, 3, R(0.5, p, 1.5)),
    rect(6, 17, 12, 3, R(0.5, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fuel-nozzle': P(4, ['pour'], swing(ALL, [20.5, 5], 6)),
  'ev-connector': P(5, ['plug'], lift(ALL, [12.25, 12.25], 1)),
  'parking-meter': P(5, ['tick'], rattle([0, 1, 2], [12, 14], 0.8)),
  'parking-barrier': P(5, ['raise'], swing([1, 2, 3], [7.5, 8], -6)),
  'toll-booth': P(5, ['raise'], swing([3, 4], [11.5, 15], -10)),
  'road-sign': P(4, ['sway'], swing([0, 3], [12, 7.5], 5)),
  'yield-sign': P(2, ['flash'], pop(ALL, [12, 12.18], 0.1)),
  'crossing-sign': P(6, ['walk'], swing([1, 2, 3, 4], [12.25, 10.5], 6)),
  'no-parking-sign': P(4, ['deny'], pop(ALL, [12, 12], 0.1)),
  crosswalk: P(5, ['walk'], ...stagger([2, 3, 4], { x: 0, y: 1 })),
}
