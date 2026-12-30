// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'room-layout': 'buildings',
  'house-key-ring': 'buildings',
  'sold-sign': 'buildings',
  'for-sale-sign': 'buildings',
  'for-rent-sign': 'buildings',
  'open-house-flag': 'buildings',
  'yard-sign': 'buildings',
  'land-plot': 'buildings',
  'survey-stake': 'buildings',
  'laser-distance-meter': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'room-layout': (p) => [
    rect(3, 3, 18, 18, R(1.5, p, 9)),
    path('M12 3L12 10'),
    path('M3 13L10 13'),
    path('M15 13L21 13'),
    path('M15 13C15 16.3 16.8 18 19.5 18'),
  ],
  'house-key-ring': (p) => [
    round(13, 7, 4, p),
    poly(
      [
        [4, 15.5],
        [8, 12],
        [12, 15.5],
        [12, 21],
        [4, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M8 12.33L9.5 9'),
    round(17.5, 13.5, 2.5, p),
    path('M17.5 16L17.5 21.5'),
    path('M17.5 19L20 19M17.5 21.5L20 21.5'),
    path('M16.3 9.27L17.5 11'),
  ],
  'sold-sign': (p) => [
    rect(3.5, 3.5, 17, 11, R(1.5, p, 5.5)),
    path('M8 9L10.8 11.8L16 6.6'),
    path('M7 14.5L7 21'),
    path('M17 14.5L17 21'),
  ],
  'for-sale-sign': (p) => [
    path('M4 21.5L4 3'),
    path('M4 5L21 5'),
    path('M10 5L10 8.5'),
    path('M18 5L18 8.5'),
    rect(7.5, 8.5, 13, 10, R(1.5, p, 5)),
    path('M16 12C15.5 10.5 12 10.7 12 12.2C12 14 16 13.2 16 14.9C16 16.5 12.5 16.6 12 15.1'),
    path('M14 10.97L14 16.16'),
  ],
  'for-rent-sign': (p) => [
    path('M4 21.5L4 3'),
    path('M4 5L21 5'),
    path('M10 5L10 8.5'),
    path('M18 5L18 8.5'),
    rect(7.5, 8.5, 13, 10, R(1.5, p, 5)),
    round(11.5, 13.5, 2, p),
    pline(
      [
        [13.5, 13.5],
        [17.5, 13.5],
        [17.5, 15.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'open-house-flag': (p) => [
    path('M6 21L6 2.99'),
    path('M6 3C12 2 20 4.5 20 10.5C20 14.5 17 15.5 6 14.5'),
    poly(
      [
        [9.5, 8.5],
        [12.5, 6],
        [15.5, 8.5],
        [15.5, 11.5],
        [9.5, 11.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4 21L9 21'),
  ],
  'yard-sign': (p) => [
    rect(3, 4, 18, 12, R(1.5, p, 6)),
    poly(
      [
        [8.5, 10],
        [12, 7],
        [15.5, 10],
        [15.5, 13.5],
        [8.5, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 16L8 21'),
    path('M16 16L16 21'),
    path('M3 21L21 21'),
  ],
  'land-plot': (p) => [
    path('M7 13.5L6 13.5L2.5 20L21.5 20L18 13.5L17 13.5'),
    path('M12 17C9.3 14.2 7.5 11.7 7.5 9C7.5 6.5 9.5 4.5 12 4.5S16.5 6.5 16.5 9C16.5 11.7 14.7 14.2 12 17Z'),
    round(12, 9, 1.5, p),
  ],
  'survey-stake': (p) => [
    poly(
      [
        [8, 6],
        [11, 6],
        [11, 16],
        [9.5, 18.5],
        [8, 16],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [11, 6.5],
        [19, 8],
        [11, 12],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M3 16.5L8.22 16.5'),
    path('M10.78 16.5L21 16.5'),
  ],
  'laser-distance-meter': (p) => [
    rect(5, 8, 9, 13.5, R(2, p, 4.5)),
    rect(7, 10.5, 5, 4, R(0.5, p, 2)),
    dot(9.5, 18),
    path('M9.5 8L9.5 2.5'),
    path('M7 2.5L12 2.5'),
    path('M18 3.41L18 20.59'),
    pline(
      [
        [16.5, 4.5],
        [18, 3],
        [19.5, 4.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [16.5, 19.5],
        [18, 21],
        [19.5, 19.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'room-layout': P(5, ['pop'], pop(ALL, [12, 12], 0.08)),
  'house-key-ring': P(7, ['swing'], swing([1, 2, 3, 4, 5, 6], [13, 3], 5)),
  'sold-sign': P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'for-sale-sign': P(7, ['swing'], swing([2, 3, 4, 5, 6], [14, 5], 6)),
  'for-rent-sign': P(7, ['swing'], swing([2, 3, 4, 5, 6], [14, 5], 6)),
  'open-house-flag': P(4, ['rattle'], flicker([1, 2], [6, 8.82])),
  'yard-sign': P(5, ['rattle'], rattle([0, 1], [12, 16], 0.8)),
  'land-plot': P(3, ['lift'], lift([1, 2], [12, 10.75], 1)),
  'survey-stake': P(4, ['rattle'], flicker(1, [11, 9.15])),
  'laser-distance-meter': P(8, ['lift'], lift([3, 4], [9.5, 5.25], 1)),
}
