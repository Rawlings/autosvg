// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ethernet-port': 'computing',
  'docking-station': 'computing',
  projector: 'computing',
  scanner: 'computing',
  'three-d-printer': 'computing',
  'drawing-tablet': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'ethernet-port': (p) => [
    rect(3.5, 3.5, 17, 17, R(2.5, p, 8.5)),
    pline(
      [
        [7, 16.5],
        [7, 9.5],
        [9.5, 9.5],
        [9.5, 7],
        [14.5, 7],
        [14.5, 9.5],
        [17, 9.5],
        [17, 16.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M10 16.5v-2.5M12 16.5v-2.5M14 16.5v-2.5'),
  ],
  'docking-station': (p) => [
    path('M7 15L7 4.5C7 3.7 7.7 3 8.5 3L13.5 3C14.3 3 15 3.7 15 4.5L15 15'),
    rect(2.5, 15, 16, 5.5, R(1.5, p, 2.75)),
    path('M6 17.75L9 17.75'),
    dot(14.5, 18),
    path('M18.5 17.75L19.3 17.75C20.3 17.75 21 18.45 21 19.45L21 21.45'),
    path('M9.5 5.5L12.5 5.5'),
  ],
  projector: (p) => [
    rect(3, 6, 18, 10, R(2.5, p, 5)),
    round(15.5, 11, 3, p),
    path('M6 9.5L9.5 9.5'),
    path('M6 12.5L9.5 12.5'),
    path('M6 16L6 18'),
    path('M18 16L18 18'),
  ],
  scanner: (p) => [
    rect(2.5, 13, 19, 7.5, R(2, p, 3.75)),
    poly(
      [
        [2.5, 11.5],
        [15, 3],
        [17, 6],
        [6, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M14.4 11.2L13.9 9.9M17.3 11V8.8M20.2 11.2L21 9.9'),
    path('M6 16.8L9 16.8'),
  ],
  'three-d-printer': (p) => [
    pline(
      [
        [4, 20.5],
        [4, 3],
        [20, 3],
        [20, 20.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M4 7L20 7'),
    poly(
      [
        [9.5, 7],
        [14.5, 7],
        [14.5, 9],
        [12, 11.5],
        [9.5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(8, 14, 8, 6.5, R(0.8, p, 3.25)),
    path('M8 17.25L16 17.25'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'drawing-tablet': (p) => [
    path('M13 5L5 5C3.5 5 2.5 6 2.5 7.5L2.5 17.5C2.5 19 3.5 20 5 20L19 20C20.5 20 21.5 19 21.5 17.5L21.5 11'),
    dot(6, 9),
    dot(6, 12),
    poly(
      [
        [11.2, 14.5],
        [12.1, 11.2],
        [19.2, 4.1],
        [21.6, 6.5],
        [14.5, 13.6],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5.5 16.5C6.5 14 7.8 14 8.3 15.5S9.8 16.5 11.56 14.14'),
    path('M17.5 5.8L19.9 8.2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ethernet-port': P(3, ['flicker'], flicker(2, [12, 15])),
  'docking-station': P(6, ['press'], press([0, 5], [11, 15], 1)),
  projector: P(6, ['pop'], pop(1, [15.5, 11], 0.15)),
  scanner: P(4, ['swing'], swing(1, [3.5, 12.5], -10)),
  'three-d-printer': P(6, ['rattle'], rattle(2, [12, 9.15], 2)),
  'drawing-tablet': P(6, ['swing'], swing([3, 5], [11.2, 14.5], 8)),
}
