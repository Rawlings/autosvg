// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, on, P, type PoseSpec, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bottling-plant': 'buildings',
  'fabrication-hangar': 'buildings',
  'tire-warehouse': 'buildings',
  'parts-store': 'buildings',
  'truck-depot': 'buildings',
  'tool-rental-shop': 'buildings',
  'electrical-substation': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'bottling-plant': (p) => [
    pline(
      [
        [3, 21],
        [3, 9],
        [12, 3],
        [21, 9],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M10.5 9.5L13.5 9.5L13.5 12C13.5 13 15 13.5 15 15L15 21L9 21L9 15C9 13.5 10.5 13 10.5 12Z'),
    path('M9 17L15 17'),
    path('M3 21L21 21'),
  ],
  'fabrication-hangar': (p) => [
    path('M2.5 21.5L2.5 11C2.5 6 6.7 2.5 12 2.5S21.5 6 21.5 11L21.5 21.5'),
    path('M2.64 9.5L21.36 9.5'),
    path('M12 9.5L12 13.5'),
    poly(
      [
        [8, 13.5],
        [16, 13.5],
        [16, 15.5],
        [13.5, 15.5],
        [13.5, 19],
        [16, 19],
        [16, 21],
        [8, 21],
        [8, 19],
        [10.5, 19],
        [10.5, 15.5],
        [8, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'tire-warehouse': (p) => [
    pline(
      [
        [3, 21],
        [3, 8],
        [12, 3],
        [21, 8],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    round(12, 14.5, 6, p),
    round(12, 14.5, 3, p),
    path('M12 8.5L12 11.5M12 17.3L12 20.5M6 14.5L9 14.5M14.8 14.5L18 14.5'),
  ],
  'parts-store': (p) => [
    path('M4 9v12h16V9'),
    path('M3 7L5 3L19 3L21 7C21 10.3 15 10.3 15 7C15 10.3 9 10.3 9 7C9 10.3 3 10.3 3 7Z'),
    path(
      'M15 15.5L16.8 15.5M7.2 15.5L9 15.5M12 12.5L12 10.7M12 18.5L12 19.8M14.12 13.38L15.32 12.18M9.88 17.62L8.68 18.82M9.88 13.38L8.68 12.18M14.12 17.62L15.32 18.82',
    ),
    round(12, 15.5, 3, p),
  ],
  'truck-depot': (p) => [
    pline(
      [
        [2.5, 20.5],
        [2.5, 6.5],
        [12, 3],
        [21.5, 6.5],
        [21.5, 20.5],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    rect(5.5, 10, 8, 7, R(1, p, 3.5)),
    poly(
      [
        [13.5, 12],
        [16.5, 12],
        [18.5, 14.5],
        [18.5, 17],
        [13.5, 17],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(8.5, 19, 2, p),
    round(15.5, 19, 2, p),
  ],
  'tool-rental-shop': (p) => [
    path('M4 9v12h16V9'),
    path('M3 7L5 3L19 3L21 7C21 10.3 15 10.3 15 7C15 10.3 9 10.3 9 7C9 10.3 3 10.3 3 7Z'),
    poly(
      [
        [12.59, 9.96],
        [17.54, 14.91],
        [15.41, 17.04],
        [10.46, 12.09],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M13 14.5L8 19.5'),
  ],
  'electrical-substation': (p) => [
    pline(
      [
        [2.5, 21.5],
        [2.5, 3],
        [21.5, 3],
        [21.5, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(6, 15.5, 12, 6, R(1.5, p, 3)),
    path('M8 15.5L8 9M12 15.5L12 3M16 15.5L16 9'),
    path('M6.5 10L10.5 10M10.5 10L14.5 10M14.5 10L17.5 10M6.5 12.5L10.5 12.5M10.5 12.5L14.5 12.5M14.5 12.5L17.5 12.5'),
    path('M8 9C8 6 5 7 2.5 5.5M16 9C16 6 19 7 21.5 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bottling-plant': P(4, ['rattle'], rattle([1, 2], [12, 21], 0.9)),
  'fabrication-hangar': P(4, ['swing'], swing([2, 3], [12, 9.5], 12)),
  'tire-warehouse': P(
    4,
    ['spin'],
    on([2, 3], [12, 14.5], wave(1, { n: 1, r: 30 })),
    on(1, [12, 14.5], pulse(1, { t: 0.2, w: 0.7, s: 0.04 })),
  ),
  'parts-store': P(
    4,
    ['spin'],
    on([2, 3], [12, 15.5], wave(1, { n: 1, r: 30 })),
    on(1, [12, 3], pulse(1, { t: 0.2, w: 0.7, y: -0.6 })),
  ),
  'truck-depot': P(5, ['rattle'], rattle([1, 2, 3, 4], [12, 21], 0.9)),
  'tool-rental-shop': P(
    4,
    ['swing'],
    swing([2, 3], [8, 19.5], 14),
    on(1, [12, 3], pulse(1, { t: 0.2, w: 0.7, y: -0.6 })),
  ),
  'electrical-substation': P(5, ['flicker'], flicker(4, [12, 3])),
}
