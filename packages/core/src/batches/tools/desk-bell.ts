// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'desk-bell': 'tools',
  'key-rack': 'tools',
  'key-fob-tag': 'tools',
  'housekeeping-cart': 'tools',
  'maid-caddy': 'tools',
  'mop-bucket': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'desk-bell': (p) => [
    path('M4.5 16C4.5 11.5 7.8 8.5 12 8.5S19.5 11.5 19.5 16Z'),
    rect(3, 16, 18, 3.5, R(1, p, 1.75)),
    path('M12 8.5L12 5'),
    path('M9.5 5L14.5 5'),
  ],
  'key-rack': (p) => [
    rect(3, 3.5, 18, 5, R(1.5, p, 2.5)),
    path('M8 8.5L8 11'),
    path('M16 8.5L16 11'),
    round(8, 13.5, 2.5, p),
    path('M8 16L8 21L10.5 21'),
    round(16, 13.5, 2.5, p),
    path('M16 16L16 21L18.5 21'),
  ],
  'key-fob-tag': (p) => [
    round(12.5, 6, 3.5, p),
    path('M10.3 8.7L8.71 11.08'),
    poly(
      [
        [5.11, 9.91],
        [11.77, 12.07],
        [8.68, 21.58],
        [2.02, 19.42],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M14.7 8.7L18.72 18.79'),
    path('M17.5 15.8L20 14.8'),
    path('M18.7 18.8L21.2 17.8'),
  ],
  'housekeeping-cart': (p) => [
    pline(
      [
        [4, 4],
        [4, 16],
        [15, 16],
        [15, 4],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M4 10L15 10'),
    rect(6.5, 6.5, 6, 3.5, R(1, p, 1.75)),
    path('M15 7L20.5 7L20 13C19.9 14 19 14.5 18 14.5L15 14.5'),
    round(6, 18.5, 1.5, p),
    round(13, 18.5, 1.5, p),
  ],
  'maid-caddy': (p) => [
    poly(
      [
        [3, 13.5],
        [21, 13.5],
        [19.5, 21],
        [4.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [10.5, 13.5],
        [10.5, 4],
        [13.5, 4],
        [13.5, 13.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    pline(
      [
        [4.5, 13.5],
        [4.5, 10],
        [5.5, 8.5],
        [6.5, 8.5],
        [7.5, 10],
        [7.5, 13.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M6 8.5L6 6L4 6'),
    rect(16.5, 9, 3, 4.5, R(1, p, 1.5)),
  ],
  'mop-bucket': () => [
    path('M3 11.5L14 11.5L12.8 20C12.7 20.6 12.3 21 11.8 21L5.2 21C4.7 21 4.3 20.6 4.2 20Z'),
    path('M4 11.5C4 6.5 13 6.5 13 11.5'),
    path('M18 3L18 14.5'),
    path('M15 21C15 16.5 16 14.5 18 14.5S21 16.5 21 21Z'),
    path('M18 17.5L18 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'desk-bell': P(4, ['ring'], press([2, 3], [12, 6.75], 1)),
  'key-rack': P(7, ['jingle'], swing([1, 3, 4], [8, 8.5], 6), swing([2, 5, 6], [16, 8.5], -6)),
  'key-fob-tag': P(6, ['jingle'], swing([1, 2], [10.5, 8.7], 6), swing([3, 4, 5], [14.5, 8.7], -6)),
  'housekeeping-cart': P(6, ['roll'], rattle(ALL, [12.25, 20], 0.8)),
  'maid-caddy': P(5, ['rattle'], swing(ALL, [12, 21], 4)),
  'mop-bucket': P(5, ['mop'], swing([2, 3, 4], [18, 3], 6)),
}
