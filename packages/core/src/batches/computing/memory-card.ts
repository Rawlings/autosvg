// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'memory-card': 'computing',
  'microphone-arm': 'computing',
  'ring-light': 'computing',
  'smart-bulb': 'computing',
  'smart-lock': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'memory-card': (p) => [
    poly(
      [
        [9, 3],
        [18, 3],
        [18, 21],
        [6, 21],
        [6, 6],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 6L9.5 9'),
    path('M12 6L12 9'),
    path('M14.5 6L14.5 9'),
  ],
  'microphone-arm': (p) => [
    rect(13, 10.5, 6, 8, R(3, p, 3)),
    path('M11 14.5C11 22.5 21 22.5 21 14.5'),
    pline(
      [
        [3, 18.5],
        [4, 9.5],
        [10, 3.5],
        [16, 5.5],
        [16, 10.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M3 18.5L6 18.5'),
  ],
  'ring-light': (p) => [
    round(12, 9.5, 7, p),
    round(12, 9.5, 4.5, p),
    rect(10.5, 7, 3, 5, R(0.5, p, 1.5)),
    path('M12 16.5L12 19.18'),
    pline(
      [
        [8, 21.5],
        [12, 19],
        [16, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'smart-bulb': () => [
    path('M9 16c0-2-3-3.5-3-7a6 6 0 0 1 12 0c0 3.5-3 5-3 7z'),
    path('M9.5 19L14.5 19'),
    path('M10.5 21.5L13.5 21.5'),
    path('M9.5 9.5a3.5 3.5 0 0 1 5 0'),
    dot(12, 12),
  ],
  'smart-lock': (p) => [
    rect(3, 3, 11, 18, R(5.5, p, 5.5)),
    round(8.5, 9, 2.5, p),
    path('M8.5 15L8.5 17'),
    path('M16.5 9C17.8 10.7 17.8 13.3 16.5 15M19 7C21.3 10 21.3 14 19 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'memory-card': P(4, ['lift'], lift(ALL, [12, 21], 1.2)),
  'microphone-arm': P(4, ['swing'], swing([0, 1], [16, 5.5], 8)),
  'ring-light': P(5, ['flicker'], flicker(1, [12, 9.5])),
  'smart-bulb': P(5, ['flicker'], flicker([3, 4], [12, 12])),
  'smart-lock': P(4, ['flicker'], flicker(3, [18, 12])),
}
