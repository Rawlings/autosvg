// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  sawmill: 'buildings',
  'steel-mill': 'buildings',
  foundry: 'buildings',
  'cement-plant': 'buildings',
  'chemical-plant': 'buildings',
  'water-treatment-plant': 'buildings',
  'recycling-center': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  sawmill: (p) => [
    pline(
      [
        [3, 21],
        [3, 9.5],
        [12, 3],
        [21, 9.5],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path(
      'M12.00 9.60 L12.25 11.41 L15.47 10.86 L14.50 12.41 L17.32 14.06 L15.58 14.62 L16.68 17.70 L14.98 17.01 L13.85 20.07 L12.99 18.46 L10.15 20.07 L10.54 18.29 L7.32 17.70 L8.76 16.58 L6.68 14.06 L8.51 14.13 L8.53 10.86 L9.88 12.09z',
    ),
    round(12, 15, 1, p),
    path('M3 21L5 21'),
    path('M19 21L21 21'),
  ],
  'steel-mill': (p) => [
    pline(
      [
        [7, 21.5],
        [3, 21.5],
        [3, 3],
        [6.5, 3],
        [6.5, 10],
        [12, 6.5],
        [12, 10],
        [17.5, 6.5],
        [17.5, 10],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    poly(
      [
        [10, 13],
        [21.5, 13],
        [21.5, 15.5],
        [17, 15.5],
        [17, 19],
        [21.5, 19],
        [21.5, 21.5],
        [10, 21.5],
        [10, 19],
        [14.5, 19],
        [14.5, 15.5],
        [10, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  foundry: (p) => [
    path('M10 3.5L18 13.5L13 16.5C11 18 9 17 7.5 15.5L4.5 11C3 9 3.5 7 5 6Z'),
    path('M9 2.2L19 14.8'),
    path('M19 14.8C20 15.6 20.5 16.5 20.5 19'),
    pline(
      [
        [15.5, 17],
        [16.5, 21.5],
        [21, 21.5],
        [22, 17],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M2.5 16L6.12 13.42'),
  ],
  'cement-plant': (p) => [
    poly(
      [
        [3, 21.5],
        [3, 5],
        [6, 2.5],
        [9, 5],
        [9, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9, 9],
        [21.5, 13.5],
        [20, 17.5],
        [9, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M14.5 9.5L13 15.5M19.5 11.5L17.62 16.63'),
    path('M13 15.02L13 21.5M18.5 17.5L18.5 21.5'),
    path('M3.05 21.5L21.5 21.5'),
  ],
  'chemical-plant': (p) => [
    round(7.5, 13.5, 4.5, p),
    path('M4.57 16.92L3.5 21'),
    path('M10.43 16.92L11.5 21'),
    rect(15, 3, 4.5, 18, R(2, p, 2.25)),
    path('M7.5 9L7.5 6L15 6'),
    path('M3.5 21L21.5 21'),
  ],
  'water-treatment-plant': (p) => [
    path('M12 2.5C14.5 5.5 15.8 7 15.8 8.7A3.8 3.8 0 0 1 8.2 8.7C8.2 7 9.5 5.5 12 2.5Z'),
    pline(
      [
        [3, 13.5],
        [3, 21],
        [21, 21],
        [21, 13.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M6 17C7.5 15.8 9 15.8 10.5 17S13.5 18.2 15 17S17.2 16 18 16.5'),
  ],
  'recycling-center': (p) => [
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
    path('M3 21L21 21'),
    path('M8 14.5C8 10.8 12.5 9 15.5 12'),
    path('M15.5 9.5L15.5 12.5L12.5 12.5'),
    path('M16 14.5C16 18.2 11.5 20 8.5 17'),
    path('M8.5 19.5L8.5 16.5L11.5 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  sawmill: P(
    5,
    ['spin'],
    on(1, [12, 15], wave(1, { n: 1, r: 24 })),
    on(2, [12, 15], pulse(1, { t: 0.2, w: 0.7, s: 0.2 })),
  ),
  'steel-mill': P(2, ['rattle'], rattle(ALL, [12.25, 21.5], 0.8)),
  foundry: P(5, ['swing'], swing([0, 1, 4], [11, 11], 8)),
  'cement-plant': P(5, ['press'], on(2, [16.25, 13.06], wave(1, { n: 3, y: 0.3 })), rattle(0, [6, 21.5], 0.8)),
  'chemical-plant': P(6, ['rattle'], rattle([0, 1, 2], [7.5, 21], 0.8)),
  'water-treatment-plant': P(3, ['bounce'], lift(0, [12, 12.5], 1.2), on(2, [12, 17], wave(1, { n: 2, x: 0.8 }))),
  'recycling-center': P(
    6,
    ['spin'],
    on([2, 3], [12, 14.5], wave(1, { n: 1, r: 30 })),
    on([4, 5], [12, 14.5], pulse(1, { t: 0.15, w: 0.75, r: 30 })),
  ),
}
