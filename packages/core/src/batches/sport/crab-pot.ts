// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'crab-pot': 'sport',
  'hunting-blind': 'sport',
  'duck-decoy': 'sport',
  'trail-camera': 'sport',
  'hunting-knife': 'sport',
  'antler-rack': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'crab-pot': (p) => [
    poly(
      [
        [5.5, 10.5],
        [18.5, 10.5],
        [21, 20.5],
        [3, 20.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M4.3 15.5L19.7 15.5'),
    path('M9 10.5L8 20.5'),
    path('M15 10.5L16 20.5'),
    path('M12 10.5C12 8.5 14 8.5 14 7'),
    round(14, 5, 2, p),
  ],
  'hunting-blind': (p) => [
    poly(
      [
        [3, 8],
        [12, 3],
        [21, 8],
      ],
      [1, 1, 1],
      p,
    ),
    rect(5, 8, 14, 8, R(1, p, 4)),
    rect(7.5, 10.5, 9, 3, R(0.5, p, 1.5)),
    path('M7 16L4.5 21'),
    path('M17 16L19.5 21'),
    path('M5.8 18.5L18.2 18.5'),
  ],
  'duck-decoy': (p) => [
    path(
      'M5 13.5C3.8 12.5 3 10.5 3.5 9C5 10 7 10.5 9 10.5C10.5 10.5 11.5 10 12 9C11 6 12.5 3.5 15 3.5C17 3.5 18 5 18 6.5L21 8L18 9C18.5 10 20 10.5 20 12.5C20 13.5 19 14.5 17.5 14.5L7 14.5C6.2 14.5 5.6 14.1 5 13.5Z',
    ),
    dot(15.5, 6.5),
    path('M3 14.5L21 14.5'),
    path('M8 14.5L8 18'),
    poly(
      [
        [6.5, 18],
        [9.5, 18],
        [10.5, 20.5],
        [5.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'trail-camera': (p) => [
    rect(5.5, 3, 13, 18, R(3, p, 6.5)),
    dot(9, 6.5),
    dot(12, 6.5),
    dot(15, 6.5),
    round(12, 12.5, 3.5, p),
    path('M10 18.5L14 18.5'),
    path('M2.5 12.5L5.5 12.5'),
    path('M18.5 12.5L21.5 12.5'),
  ],
  'hunting-knife': (p) => [
    path('M8.5 12L16 4.5C17.5 3.5 19 3.5 20 3.5C20 7.5 18 11 13 16.5Z'),
    path('M6.5 10L14.5 18'),
    pline(
      [
        [9.5, 13],
        [3.5, 19],
        [5.5, 21],
        [11.5, 15],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
  ],
  'antler-rack': () => [
    path('M10.5 13.5C6 13 3 9.5 3.5 3.5'),
    path('M13.5 13.5C18 13 21 9.5 20.5 3.5'),
    path('M4.2 8.8C6.5 8.5 7.5 6.5 7.5 4'),
    path('M19.8 8.8C17.5 8.5 16.5 6.5 16.5 4'),
    path('M7.8 12.7C9.5 11.5 10.5 10 10.5 8'),
    path('M16.2 12.7C14.5 11.5 13.5 10 13.5 8'),
    path('M9 13.5L15 13.5L14 19C13.5 21.5 10.5 21.5 10 19Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'crab-pot': P(6, ['bob'], lift(ALL, [12, 20.5], 1)),
  'hunting-blind': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'duck-decoy': P(5, ['bob'], rattle([0, 1], [12.17, 9], 0.8)),
  'trail-camera': P(8, ['flash'], pop(4, [12, 12.5], 0.15)),
  'hunting-knife': P(3, ['slash'], swing(ALL, [4.08, 20.42], 8)),
  'antler-rack': P(7, ['bounce'], lift(ALL, [12, 20.88], 1)),
}
