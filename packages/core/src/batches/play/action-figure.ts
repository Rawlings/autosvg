// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'action-figure': 'play',
  ragdoll: 'play',
  dollhouse: 'play',
  'toy-car': 'play',
  'toy-truck': 'play',
}

export const recipes: Record<string, Recipe> = {
  'action-figure': (p) => [
    round(12, 5, 2.5, p),
    poly(
      [
        [8, 8.5],
        [16, 8.5],
        [14.5, 13.5],
        [9.5, 13.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [8.41, 9.15],
        [5, 11],
        [5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [15.59, 9.15],
        [19, 7],
        [19, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M10.5 13.5L9 18.5'),
    path('M13.5 13.5L15 18.5'),
    rect(5, 18.5, 14, 3, R(1.5, p, 1.5)),
  ],
  ragdoll: (p) => [
    round(12, 8, 5, p),
    path('M7.5 5.8C5 6 3.5 8.5 4 12'),
    path('M16.5 5.8C19 6 20.5 8.5 20 12'),
    poly(
      [
        [12, 13],
        [17.5, 19],
        [6.5, 19],
      ],
      [1, 1, 1],
      p,
    ),
    path('M9.5 19L9.5 21.5'),
    path('M14.5 19L14.5 21.5'),
    dot(10, 7.5),
    dot(14, 7.5),
  ],
  dollhouse: (p) => [
    poly(
      [
        [9, 9.5],
        [15.5, 3.5],
        [21.5, 9.5],
        [21.5, 20.5],
        [9, 20.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [9, 9.5],
        [3, 8],
        [3, 18],
        [9, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9 15L21.5 15'),
    path('M15.5 15L15.5 20.5'),
    round(15.5, 10, 1.5, p),
  ],
  'toy-car': (p) => [
    path('M3 16L3 13C3 12 3.5 11 5 11L6 11C6.5 7 9 5 12 5S17.5 7 18 11L19 11C20.5 11 21 12 21 13L21 16L18.79 16'),
    round(8, 17, 3, p),
    round(16, 17, 3, p),
    path('M10.85 16L13.15 16'),
    round(12, 10, 1.5, p),
  ],
  'toy-truck': (p) => [
    path('M11.5 14.5L11.5 5.5L16.5 5.5L21 10.5L21 14.5'),
    path('M6.5 14.5L21 14.5'),
    rect(3.5, 9.5, 8, 5, R(1, p, 2.5)),
    round(7.5, 17, 2.5, p),
    round(17, 17, 2.5, p),
    rect(5, 4.5, 4.5, 5, R(1, p, 2.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'action-figure': P(7, ['swing'], swing(3, [16, 9], 10)),
  ragdoll: P(8, ['swing'], swing(ALL, [12, 3], 6)),
  dollhouse: P(5, ['swing'], swing(1, [9, 14.5], 6)),
  'toy-car': P(5, ['rattle'], rattle(ALL, [12, 20], 0.9)),
  'toy-truck': P(6, ['rattle'], rattle(ALL, [12.25, 19.5], 0.9)),
}
