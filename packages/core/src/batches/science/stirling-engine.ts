// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stirling-engine': 'science',
  'drinking-bird': 'science',
  'hand-boiler': 'science',
  'plasma-globe': 'science',
  'falling-apple': 'science',
  'photoelectric-cell': 'science',
}

export const recipes: Record<string, Recipe> = {
  'stirling-engine': (p) => [
    rect(2.5, 6.5, 10, 6, R(1.5, p, 3)),
    path('M6 6.5L6 12.5'),
    path('M9 6.5L9 12.5'),
    round(17, 9.5, 4.5, p),
    path('M12.5 9.5L17 9.5'),
    path('M17 14L17 19.5'),
    path('M3 19.5L21 19.5'),
    path('M7.5 14.5C8.5 15.7 9.2 16.4 9.2 17.3A1.7 1.7 0 0 1 5.8 17.3C5.8 16.4 6.5 15.7 7.5 14.5Z'),
  ],
  'drinking-bird': (p) => [
    round(12.5, 8.5, 3, p),
    path('M8 5.5h9M10 5.5v-3h5v3'),
    path('M9.5 9L4.5 11.5'),
    path('M12.5 11.5L12.5 15'),
    round(12.5, 18, 3, p),
    path('M4.5 21.5L12.5 13L20.5 21.5'),
  ],
  'hand-boiler': (p) => [
    round(12, 6, 3.5, p),
    path('M12 9.5C12 10.3 15.5 10 15.5 11.3S8.5 12.3 8.5 13.7C8.5 14.5 12 14.2 12 14.5'),
    round(12, 18, 3.5, p),
    path('M8.5 18L15.5 18'),
    dot(12, 6),
  ],
  'plasma-globe': (p) => [
    round(12, 10.5, 8, p),
    round(12, 10.5, 1.5, p),
    path('M10.7 9.7L9 10.3L8 7.5L6.3 7.1'),
    path('M13.3 9.7L14 7.5L16.5 7.5L17.77 4.96'),
    path('M12.5 11.9L14.8 13L15 15.5'),
    pline(
      [
        [7.67, 17.23],
        [6, 21.5],
        [18, 21.5],
        [16.33, 17.23],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'falling-apple': () => [
    path(
      'M12 11.5C10 10.5 6 10.3 6 14.8C6 18.3 8.7 21.5 10.3 21.5C11.1 21.5 11.4 21 12 21C12.6 21 12.9 21.5 13.7 21.5C15.3 21.5 18 18.3 18 14.8C18 10.3 14 10.5 12 11.5z',
    ),
    path('M12 11.5C12 9.8 12.8 9 14 8.5'),
    path('M8 3L8 7.5'),
    path('M16 2.5L16 6'),
    path('M12 2.5L12 5.5'),
  ],
  'photoelectric-cell': (p) => [
    rect(10, 3, 11, 14, R(5.5, p, 5.5)),
    path('M17 6C19 8 19 11.5 17 13.5'),
    path('M13.5 6.5L13.5 17M13.5 17L13.5 21.5M17.5 17L17.5 21.5'),
    path('M3.5 5L7 8.5M4 8.5L7 8.5L7 5.5'),
    path('M3.5 11L7 14.5M4 14.5L7 14.5L7 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stirling-engine': P(8, ['flicker'], flicker(7, [7.5, 19])),
  'drinking-bird': P(6, ['swing'], swing([0, 1, 2, 3, 4], [12.5, 13], 14)),
  'hand-boiler': P(
    5,
    ['boil'],
    on(4, [12, 6], pulse(1, { t: 0, w: 0.6, y: -1.2 }), pulse(1, { t: 0.4, w: 0.6, x: 0.8 })),
  ),
  'plasma-globe': P(6, ['flicker'], flicker([2, 3, 4], [12, 10.5])),
  'falling-apple': P(5, ['fall'], lift(ALL, [12, 21.5], 1.2)),
  'photoelectric-cell': P(
    5,
    ['pulse'],
    on(3, [5.25, 6.75], pulse(1, { t: 0, w: 0.6, x: 1, y: 1 })),
    on(4, [5.25, 12.75], pulse(1, { t: 0.3, w: 0.6, x: 1, y: 1 })),
  ),
}
