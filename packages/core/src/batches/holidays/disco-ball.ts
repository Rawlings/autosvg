// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'disco-ball': 'holidays',
  'photo-booth': 'holidays',
  'confetti-cannon': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'disco-ball': (p) => [
    path('M12 2.5L12 6'),
    round(12, 13.5, 7.5, p),
    path('M12 6C7 9.5 7 17.5 12 21M12 6C17 9.5 17 17.5 12 21'),
    path('M4.8 11.5L19.2 11.5'),
    path('M5.4 17L18.6 17'),
  ],
  'photo-booth': (p) => [
    pline(
      [
        [4, 21.5],
        [4, 2.5],
        [20, 2.5],
        [20, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M4 7L20 7'),
    dot(12, 4.5),
    path('M4 15C5.3 16.5 6.7 16.5 8 15C9.3 16.5 10.7 16.5 12 15C13.3 16.5 14.7 16.5 16 15C17.3 16.5 18.7 16.5 20 15'),
    path('M9.5 16.08L9.5 21.5'),
    path('M14.5 16.08L14.5 21.5'),
  ],
  'confetti-cannon': (p) => [
    poly(
      [
        [2.5, 12.5],
        [11, 7],
        [14.5, 12.5],
        [6, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.2 5.8L15.8 14.5'),
    round(9, 18.5, 3, p),
    path('M14.5 7C14.5 5 15.5 3.5 17 2.5M17 10C18.5 8.5 20 8 21.5 8.5'),
    dot(20, 5),
    dot(19.5, 13),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'disco-ball': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
  'photo-booth': P(6, ['swing'], swing(3, [12, 7], 3)),
  'confetti-cannon': P(6, ['pop'], pop([3, 4, 5], [13, 10], 0.12)),
}
