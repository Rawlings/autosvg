// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mouse-trap': 'tools',
  'bug-zapper': 'tools',
  'trouser-hanger': 'tools',
  'laundry-ticket': 'tools',
  'laundry-scoop': 'tools',
  'stain-remover-pen': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'mouse-trap': (p) => [
    rect(5, 2.5, 14, 19, R(2, p, 7)),
    path('M5 11.5L19 11.5'),
    pline(
      [
        [8, 11.5],
        [8, 5.5],
        [16, 5.5],
        [16, 11.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(12, 11.5, 2, p),
    poly(
      [
        [8.5, 18.5],
        [15.5, 18.5],
        [15.5, 14.5],
      ],
      [1, 1, 1],
      p,
    ),
  ],
  'bug-zapper': (p) => [
    round(12, 4, 1.5, p),
    path('M6 9C7 4.5 17 4.5 18 9Z'),
    rect(7, 9, 10, 9.5, R(1, p, 4.75)),
    path('M12.8 10.5L10 14.2L12 14.2L11.2 17L14 13.3L12 13.3Z'),
    rect(5.5, 18.5, 13, 3, R(1.5, p, 1.5)),
    path('M2.5 11L4.5 12M2.5 16L4.5 15'),
    path('M21.5 11L19.5 12M21.5 16L19.5 15'),
  ],
  'trouser-hanger': (p) => [
    path('M12 8L12 6.5C13.5 6.5 14.5 5.7 14.5 4.5S13.5 2.5 12 2.5S9.5 3.3 9.5 4.5'),
    path('M4 8L20 8'),
    poly(
      [
        [7, 10.5],
        [17, 10.5],
        [18, 21.5],
        [13.5, 21.5],
        [12, 15],
        [10.5, 21.5],
        [6, 21.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8 8L8 10.5'),
    path('M16 8L16 10.5'),
  ],
  'laundry-ticket': (p) => [
    path('M5 2.5L19 2.5L19 21.5L16.7 20L14.35 21.5L12 20L9.65 21.5L7.3 20L5 21.5Z'),
    round(12, 6, 1, p),
    poly(
      [
        [8, 11.5],
        [10.5, 9.8],
        [13.5, 9.8],
        [16, 11.5],
        [15, 13.8],
        [14, 13.4],
        [14, 16.8],
        [10, 16.8],
        [10, 13.4],
        [9, 13.8],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'laundry-scoop': (p) => [
    poly(
      [
        [2.5, 12],
        [14.5, 12],
        [13, 20.5],
        [4, 20.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    rect(14.5, 12, 7, 3, R(1.5, p, 1.5)),
    path('M5 12c0-7 7-7 7 0'),
    dot(17, 4),
    dot(19.5, 7.5),
    dot(15.5, 8.5),
  ],
  'stain-remover-pen': (p) => [
    poly(
      [
        [18.16, 1.81],
        [21.69, 5.34],
        [11.79, 15.24],
        [8.26, 11.71],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [8.61, 12.06],
        [11.44, 14.89],
        [8.12, 16.52],
        [6.98, 15.38],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M14.97 4.99L18.51 8.53'),
    path('M3.5 19C2 17.5 4 16 5.5 17C6 15 9 15.5 8 17.5C10 18 9 20.5 7 20C6 21.5 3.5 21 3.5 19Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mouse-trap': P(5, ['press'], swing(2, [12, 11.5], 8), on(3, [12, 11.5], pulse(1, { t: 0.3, w: 0.7, s: 0.12 }))),
  'bug-zapper': P(7, ['flicker'], flicker(3, [12, 13.75])),
  'trouser-hanger': P(5, ['swing'], swing(ALL, [12, 3], 8)),
  'laundry-ticket': P(3, ['swing'], swing(ALL, [12, 6], 8)),
  'laundry-scoop': P(6, ['lift'], ...stagger([3, 4, 5], { x: 0, y: 1.2 })),
  'stain-remover-pen': P(4, ['rattle'], rattle([0, 1, 2], [13.97, 9.53], 1)),
}
