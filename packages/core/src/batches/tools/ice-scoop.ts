// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ice-scoop': 'tools',
  'crab-cracker': 'tools',
  'lobster-pick': 'tools',
  'fish-crate': 'tools',
  'ice-display': 'tools',
  'fish-kettle': 'tools',
  'shellfish-bag': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'ice-scoop': (p) => [
    rect(1.5, 12, 8, 3, R(1.5, p, 1.5)),
    path('M9.5 9.5L12 9.5C13.5 12 17 13 22.5 13C21.5 17 18.5 19.5 14.5 19.5L9.5 19.5Z'),
    poly(
      [
        [12.63, 5.46],
        [16.54, 4.63],
        [17.37, 8.54],
        [13.46, 9.37],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [19.04, 6.61],
        [21.89, 7.54],
        [20.96, 10.39],
        [18.11, 9.46],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'crab-cracker': (p) => [
    round(12, 4.5, 2.5, p),
    path('M10 6C7.5 10 6 15.5 5.5 21.5'),
    path('M14 6C16.5 10 18 15.5 18.5 21.5'),
    path('M8.72 8.37L11 10L8.5 11.5L10.5 13L8 14.5'),
    path('M15.28 8.37L13 10L15.5 11.5L13.5 13L16 14.5'),
  ],
  'lobster-pick': (p) => [
    poly(
      [
        [14.47, 14.4],
        [16.6, 16.53],
        [9.53, 23.6],
        [7.4, 21.47],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.88 13.12L14.12 8.88'),
    path('M11.82 1.18L10.06 2.95C8.64 4.37 8.78 5.92 10.06 7.19S12.88 8.61 14.3 7.19L16.07 5.43'),
  ],
  'fish-crate': (p) => [
    rect(3, 13, 18, 8, R(1.5, p, 4)),
    path('M9.5 16.5L14.5 16.5'),
    path('M4 8C6 5 8 4 10 4S14 5.5 15 8C14 10.5 12 12 10 12S6 11 4 8Z'),
    poly(
      [
        [15, 8],
        [20, 4.5],
        [20, 11.5],
      ],
      [1, 1, 1],
      p,
    ),
    dot(7.5, 7),
  ],
  'ice-display': (p) => [
    path('M4.5 6.5C6.5 3 12 3 14.5 6.5C12 10 6.5 10 4.5 6.5Z'),
    poly(
      [
        [14.5, 6.5],
        [18.5, 3.5],
        [18.5, 9.5],
      ],
      [1, 1, 1],
      p,
    ),
    path(
      'M3.05 14.61C3.5 12 5.5 11.5 7.5 12.5C8.5 11 11 11 12 12.5C13 11 15.5 11 16.5 12.5C18.5 11.5 20.5 12 20.95 14.61',
    ),
    poly(
      [
        [2, 14.5],
        [22, 14.5],
        [19.5, 20.5],
        [4.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(7.5, 6),
  ],
  'fish-kettle': (p) => [
    rect(4, 11, 16, 8, R(2.5, p, 4)),
    path('M4 11C4 9 7.5 7.5 12 7.5S20 9 20 11'),
    path('M10 7.6L10 5.5L14 5.5L14 7.6'),
    path('M4 13.5L2 13.5L2 16L4 16'),
    path('M20 13.5L22 13.5L22 16L20 16'),
  ],
  'shellfish-bag': (p) => [
    path('M9 7C5 10 3.5 14 4 17S7.5 21.5 12 21.5S19.5 20 20 17S19 10 15 7Z'),
    poly(
      [
        [7.5, 2.5],
        [12, 4],
        [16.5, 2.5],
        [15, 7],
        [9, 7],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M12 18L8.2 13.8C9.5 10.8 14.5 10.8 15.8 13.8Z'),
    path('M12 18L12 11.55'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ice-scoop': P(4, ['scoop'], swing(ALL, [12, 12.16], 10)),
  'crab-cracker': P(5, ['crack'], swing([1, 3], [12, 4.5], 6), swing([2, 4], [12, 4.5], -6)),
  'lobster-pick': P(3, ['poke'], lift(ALL, [12.05, 12.08], 1)),
  'fish-crate': P(5, ['flop'], swing([2, 3, 4], [12, 8], 6)),
  'ice-display': P(5, ['chill'], lift([0, 1, 4], [11.5, 6.5], 0.8)),
  'fish-kettle': P(5, ['boil'], rattle([1, 2], [12, 11], 0.8)),
  'shellfish-bag': P(4, ['sway'], swing(ALL, [12, 3.08], 6)),
}
