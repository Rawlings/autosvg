// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  amplifier: 'sound',
  'mixing-desk': 'sound',
  'vinyl-record': 'sound',
  cassette: 'sound',
  gramophone: 'sound',
  earbuds: 'sound',
}

export const recipes: Record<string, Recipe> = {
  amplifier: (p) => [
    rect(3, 6, 18, 15, R(2.5, p, 7.5)),
    path('M8.5 6L8.5 4.5C8.5 3.7 9.2 3 10 3L14 3C14.8 3 15.5 3.7 15.5 4.5L15.5 6'),
    path('M3 10.5L21 10.5'),
    round(12, 15.5, 3, p),
    dot(6.5, 8),
    dot(9.5, 8),
    dot(12.5, 8),
  ],
  'mixing-desk': (p) => [
    poly(
      [
        [4.5, 4],
        [19.5, 4],
        [21.5, 20],
        [2.5, 20],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.5 7.5L7.5 16.5'),
    path('M12 7.5L12 16.5'),
    path('M16.5 7.5L16.5 16.5'),
    path('M6 13.5L9 13.5'),
    path('M10.5 9.5L13.5 9.5'),
    path('M15 12L18 12'),
  ],
  'vinyl-record': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 4, p),
    dot(12, 12),
    path('M5.5 11C6 8.5 8 6.2 10.5 5.6'),
    path('M18.5 13C18 15.5 16 17.8 13.5 18.4'),
  ],
  cassette: (p) => [
    rect(2.5, 5, 19, 14, R(2.5, p, 7)),
    round(8, 11, 2, p),
    round(16, 11, 2, p),
    path('M10 11L14 11'),
    pline(
      [
        [6.5, 19],
        [8, 15.5],
        [16, 15.5],
        [17.5, 19],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  gramophone: (p) => [
    rect(3, 15.5, 13, 6, R(1.5, p, 3)),
    path('M13.5 3C12 7.5 9.5 9.5 6 10C10 9.5 15.5 10.5 20 12'),
    path('M20 12C19 13 16.6 11.4 14.8 9C13 6.5 12.5 3.8 13.5 3C14.5 2.2 16.9 3.6 18.7 6C20.5 8.5 21 11 20 12Z'),
    path('M6 10C4 11.5 5 15 9 15.5'),
    pline(
      [
        [16, 18.5],
        [19, 18.5],
        [19, 16.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  earbuds: () => [
    path('M9.5 9.5v9C9.5 20.5 6.5 20.5 6.5 18.5v-6C4.5 12 3 10.5 3 8.5C3 6.3 4.8 4.5 7 4.5C9.2 4.5 9.5 6.5 9.5 9.5z'),
    path(
      'M14.5 9.5v9C14.5 20.5 17.5 20.5 17.5 18.5v-6C19.5 12 21 10.5 21 8.5C21 6.3 19.2 4.5 17 4.5C14.8 4.5 14.5 6.5 14.5 9.5z',
    ),
    path('M7 8L7 9.5'),
    path('M17 8L17 9.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  amplifier: P(7, ['thump'], pop(3, [12, 15.5], 0.12)),
  'mixing-desk': P(7, ['fade'], lift(4, [7.5, 13.5], 2)),
  'vinyl-record': P(5, ['spin'], swing([3, 4], [12, 12], 25)),
  cassette: P(5, ['play'], rattle(ALL, [12, 12], 0.8)),
  gramophone: P(5, ['play'], pop([1, 2], [6, 7.54], 0.08)),
  earbuds: P(4, ['bob'], lift([0, 2], [6.25, 12.25], 1), lift([1, 3], [17.75, 12.25], 1.5)),
}
