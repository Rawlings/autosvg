// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cone-crusher': 'industry',
  trommel: 'industry',
  'flotation-cell': 'industry',
  'thickener-tank': 'industry',
  'stockpile-stacker': 'industry',
  reclaimer: 'industry',
  'dynamite-stick': 'industry',
  'blasting-detonator': 'industry',
  'fuse-cord': 'industry',
  'explosive-crate': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'cone-crusher': (p) => [
    pline(
      [
        [3, 4],
        [5, 11],
        [2.5, 19],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [21, 4],
        [19, 11],
        [21.5, 19],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [10.5, 7],
        [13.5, 7],
        [18, 17],
        [6, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 3L12 7'),
    rect(9, 17, 6, 4, R(0.75, p, 2)),
  ],
  trommel: (p) => [
    poly(
      [
        [4.13, 2.73],
        [21.74, 6.47],
        [19.87, 15.27],
        [2.26, 11.53],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7 8L7 8M11 9L11 9M15 10L15 10M9 11.5L9 11.5M13 12.3L13 12.3M17.5 8.5L17.5 8.5'),
    round(6.5, 17, 2, p),
    round(17.5, 18.5, 2, p),
  ],
  'flotation-cell': (p) => [
    poly(
      [
        [4, 8],
        [20, 8],
        [20, 18],
        [17, 21],
        [7, 21],
        [4, 18],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 2L12 16.5'),
    path('M8.5 16.5L15.5 16.5'),
    rect(9, 2, 6, 3, R(0.75, p, 1.5)),
    round(7.5, 11.5, 1.5, p),
    round(16.5, 12.5, 1.5, p),
  ],
  'thickener-tank': (p) => [
    poly(
      [
        [3, 7],
        [21, 7],
        [21, 12],
        [12, 17],
        [3, 12],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M2 4L22 4'),
    path('M12 4L12 14'),
    pline(
      [
        [6.5, 10.5],
        [12, 13],
        [17.5, 10.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [12, 16.86],
        [12, 20.5],
        [18, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6 4L6 7M18 4L18 7'),
  ],
  'stockpile-stacker': () => [
    path('M11 20L15.7 13C16.1 12.4 16.9 12.4 17.3 13L22 20Z'),
    path('M2.5 14L15 4'),
    path('M6 11.5L4 20'),
    path('M6 11.5L9 20'),
    dot(16.5, 6.5),
    dot(16.5, 9.5),
  ],
  reclaimer: (p) => [
    round(6.5, 9, 3.5, p),
    path('M6.5 3.5v2M12 9h-2M6.5 14.5v-2M1.5 9H3M2.8 5.3l1.2 1.2M10.2 5.3L9 6.5'),
    pline(
      [
        [10, 9],
        [18, 9],
        [18, 17],
      ],
      [0, 1, 0],
      p,
    ),
    rect(14, 17, 8, 4, R(2, p, 2)),
    path('M2 21l4-4c.3-.3.7-.3 1 0l4 4'),
  ],
  'dynamite-stick': (p) => [
    poly(
      [
        [11.53, 6.92],
        [16.9, 11.42],
        [7.9, 22.14],
        [2.53, 17.64],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.28 9.6L14.65 14.1M4.78 14.96L10.15 19.46'),
    path('M15.5 8C16.5 6 15.5 5 16.5 3.5S19 2.5 19.5 3.5'),
    path('M19.5 6L19.5 8M21 3.5L21 3.5'),
  ],
  'blasting-detonator': (p) => [
    rect(5, 12, 14, 9, R(1.5, p, 4.5)),
    path('M12 12L12 3.5'),
    path('M7 3.5L17 3.5'),
    path('M8 12L8 10M16 12L16 10'),
    path('M10 16.5L14 16.5'),
  ],
  'fuse-cord': () => [
    path('M17 8c-1 3-2 3-5 3-5 0-8.5 2-8.5 5s3.5 5 8.5 5 8.5-2 8.5-5-3.5-4.5-7.5-4.5-6 1.5-6 3.5 2 3 5 3'),
    path('M17 2v2M13.5 3.5L15 5M20.5 3.5L19 5M21.5 8h-2'),
    dot(17, 7.5),
  ],
  'explosive-crate': (p) => [
    rect(3, 8.5, 18, 13, R(1.5, p, 6.5)),
    path('M12 11l1.2 2.5 2.8-.8-.8 2.8 2.3 1.3-2.5 1-.2 2.2-2.8-1.3-2.8 1.3-.2-2.2-2.5-1 2.3-1.3-.8-2.8 2.8.8z'),
    path('M7 8.5V5M12 8.5V5M17 8.5V5'),
    path('M7 5c0-2 2-1 2-3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cone-crusher': P(5, ['rattle'], rattle([2, 3], [12, 17], 1)),
  trommel: P(4, ['swing'], rattle([0, 1], [12, 9], 1)),
  'flotation-cell': P(6, ['lift'], lift([4, 5], [12, 12], -1.5)),
  'thickener-tank': P(6, ['swing'], rattle(3, [12, 11.73], 1)),
  'stockpile-stacker': P(6, ['lift'], lift([4, 5], [16.5, 8], 1.5)),
  reclaimer: P(5, ['swing'], swing([0, 1], [6.5, 9], 60)),
  'dynamite-stick': P(4, ['flicker'], flicker(3, [20.25, 5.75])),
  'blasting-detonator': P(5, ['press'], press([1, 2], [12, 3.5], 3)),
  'fuse-cord': P(3, ['flicker'], flicker([1, 2], [17.5, 5])),
  'explosive-crate': P(4, ['flicker'], flicker(1, [12, 15.5])),
}
