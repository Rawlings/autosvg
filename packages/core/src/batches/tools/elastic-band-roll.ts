// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'elastic-band-roll': 'tools',
  'fringe-trim': 'tools',
  tassel: 'tools',
  'iron-on-patch': 'tools',
  'fabric-roll': 'tools',
  'sewing-basket': 'tools',
  'sewing-pattern': 'tools',
  buttonhole: 'tools',
  'darning-mushroom': 'tools',
  'leather-needle': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'elastic-band-roll': (p) => [
    round(9.5, 10, 7, p),
    round(9.5, 10, 3.5, p),
    path('M9.5 17L21.5 17L21.5 21.5L9.5 21.5'),
    path('M13 17L13 21.5'),
    path('M17 17L17 21.5'),
  ],
  'fringe-trim': (p) => [
    rect(2.5, 4, 19, 5, R(1.5, p, 2.5)),
    path('M5 9C6.5 13 3.5 16 5 20'),
    path('M9.7 9C11.2 13 8.2 16 9.7 20'),
    path('M14.3 9C15.8 13 12.8 16 14.3 20'),
    path('M19 9C20.5 13 17.5 16 19 20'),
  ],
  tassel: (p) => [
    round(12, 4.5, 2, p),
    path('M8 12C8 8.5 9.5 6.25 12 6.25S16 8.5 16 12Z'),
    rect(7.5, 12, 9, 2.5, R(0.75, p, 1.25)),
    path('M8 14.5L5.5 21.5L18.5 21.5L16 14.5'),
    path('M10.5 14.5L9.5 21.5'),
    path('M13.5 14.5L14.5 21.5'),
  ],
  'iron-on-patch': (p) => [
    round(12, 12, 9.5, p),
    path(
      'M12 5.5A6.5 6.5 0 0 1 15.2 6.3M17.7 9A6.5 6.5 0 0 1 18.5 12M17.7 15A6.5 6.5 0 0 1 15.2 17.7M12 18.5A6.5 6.5 0 0 1 8.8 17.7M6.3 15A6.5 6.5 0 0 1 5.5 12M6.3 9A6.5 6.5 0 0 1 8.8 6.3',
    ),
    path('M12 8.5L13 11L15.7 11.2L13.6 12.9L14.3 15.5L12 14.1L9.7 15.5L10.4 12.9L8.3 11.2L11 11Z'),
  ],
  'fabric-roll': (p) => [
    rect(2.5, 3, 19, 7.5, R(3.5, p, 3.75)),
    path('M17.5 3C15.5 5 15.5 8.5 17.5 10.5'),
    path('M4.5 10.22L4.5 19.5C6.5 18 8.5 18 10.5 19.5S14.5 21 16.5 19.5L16.5 10.5'),
    path('M8.5 10.5L8.5 18.5'),
    path('M12.5 10.5L12.5 20.5'),
  ],
  'sewing-basket': (p) => [
    path('M3 11L21 11L19.2 19.5A2 2 0 0 1 17.2 21L6.8 21A2 2 0 0 1 4.8 19.5Z'),
    path('M7 11c0-6 10-6 10 0'),
    path('M3.71 14.5L20.29 14.5'),
    rect(4.5, 5, 4, 6, R(1, p, 2)),
    path('M18 11L20.5 3.5'),
  ],
  'sewing-pattern': (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    path('M4.5 6.5L19.5 6.5'),
    poly(
      [
        [9.5, 9],
        [10.8, 10.2],
        [13.2, 10.2],
        [14.5, 9],
        [14, 13],
        [16, 18.5],
        [8, 18.5],
        [10, 13],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  buttonhole: (p) => [
    rect(5, 3.5, 4, 17, R(2, p, 2)),
    path('M5 7L2.5 7M5 12L2.5 12M5 17L2.5 17M9 7L11.5 7M9 12L12.5 12M9 17L11.5 17'),
    round(17, 12, 4.5, p),
    dot(15.5, 12),
    dot(18.5, 12),
  ],
  'darning-mushroom': () => [
    path('M3 11C3 6 7 2.5 12 2.5S21 6 21 11C21 12.5 17 13.5 12 13.5S3 12.5 3 11Z'),
    path(
      'M10 13.5C10.5 16.5 8.5 18 8.5 19.5C8.5 21 9.5 21.5 10.5 21.5L13.5 21.5C14.5 21.5 15.5 21 15.5 19.5C15.5 18 13.5 16.5 14 13.5',
    ),
    path('M8.5 6.5L15.5 6.5M8.5 9.5L15.5 9.5M10.5 5L10.5 11M13.5 5L13.5 11'),
  ],
  'leather-needle': (p) => [
    poly(
      [
        [18.99, 2.79],
        [21.46, 5.26],
        [16.51, 10.21],
        [14.04, 7.74],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    path('M15.3 9L8 16.5'),
    path('M8 16.5L9.5 19L3 21L5 14.5Z'),
    path('M17.5 6.5C22 10 19 13 16 14S13 20 17 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'elastic-band-roll': P(
    5,
    ['stretch'],
    lift([0, 1], [9.5, 10], 0),
    on([2, 3, 4], [9.5, 19.25], pulse(1, { t: 0, w: 1, h: 0.12 })),
  ),
  'fringe-trim': P(5, ['sway'], swing([1, 2, 3, 4], [12, 9], 8)),
  tassel: P(6, ['sway'], swing(ALL, [12, 3], 10)),
  'iron-on-patch': P(3, ['press'], press(ALL, [12, 21.5], 1)),
  'fabric-roll': P(5, ['unroll'], rattle(ALL, [12, 11.81], 0.8)),
  'sewing-basket': P(5, ['bounce'], lift(ALL, [12, 21], 1)),
  'sewing-pattern': P(3, ['flip'], pop(2, [12, 14], 0.1)),
  buttonhole: P(5, ['slip'], lift([2, 3, 4], [17, 12], 0), ...stagger([2, 3, 4], { x: -2, y: 0 })),
  'darning-mushroom': P(3, ['darn'], rattle(ALL, [12, 21.5], 0.8)),
  'leather-needle': P(4, ['stitch'], press([0, 1, 2], [11.87, 12.26], 1)),
}
