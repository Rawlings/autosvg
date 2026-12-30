// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'welding-rod-holder': 'industry',
  'ground-clamp': 'industry',
  'welder-machine': 'industry',
  'cutting-torch': 'industry',
  'plasma-cutter': 'industry',
  'laser-cutter': 'industry',
  'waterjet-cutter': 'industry',
  'press-brake': 'industry',
  'sheet-roller': 'industry',
  'shear-machine': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'welding-rod-holder': (p) => [
    poly(
      [
        [2.02, 19.05],
        [9.8, 11.27],
        [12.98, 14.45],
        [5.2, 22.23],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M8.9 12.31L13.5 6.5L16.5 7.5'),
    path('M11.89 15.44L17 10L16.5 7.5'),
    path('M11.5 2.5L21 12'),
  ],
  'ground-clamp': (p) => [
    poly(
      [
        [3.5, 5],
        [5, 3],
        [14, 7],
        [17, 7],
        [17, 10],
        [12, 10],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [3.5, 17],
        [5, 19],
        [14, 15],
        [17, 15],
        [17, 12],
        [12, 12],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [17, 8.5],
        [20, 8.5],
        [20, 20.5],
      ],
      [0, 2, 0],
      p,
    ),
    path('M17 13.5L20 13.5'),
  ],
  'welder-machine': (p) => [
    rect(3, 7, 18, 12.5, R(2, p, 6.25)),
    pline(
      [
        [8, 7],
        [8, 3.5],
        [16, 3.5],
        [16, 7],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(8, 11.5, 2, p),
    round(16, 11.5, 2, p),
    path('M6.5 16L8.5 16'),
    path('M15.5 16L17.5 16'),
  ],
  'cutting-torch': (p) => [
    pline(
      [
        [21.5, 12],
        [9.5, 5],
        [6.5, 8.5],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [20, 15.5],
        [10, 9.5],
        [8, 10.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(17, 6, 2, p),
    path('M17 8L17 9.41'),
    path('M6 11C2 14 2.5 17 3 20.5C6 19.5 8.5 17.5 6 11Z'),
  ],
  'plasma-cutter': (p) => [
    poly(
      [
        [12, 3],
        [16, 7],
        [10, 13],
        [8, 13],
        [6, 11],
        [6, 9],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13, 4],
        [18, 2.5],
        [21.5, 6],
        [20, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [6, 14],
        [4, 18],
        [7, 17],
        [5, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M2.5 21L21.5 21'),
  ],
  'laser-cutter': (p) => [
    rect(8, 4, 8, 7, R(2, p, 3.5)),
    poly(
      [
        [9.5, 11],
        [14.5, 11],
        [12, 14],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M12 13.72L12 20.5'),
    path('M2.5 20.5L21.5 20.5'),
    path('M7 16L9 18'),
    path('M17 16L15 18'),
  ],
  'waterjet-cutter': (p) => [
    rect(9, 2.5, 6, 7, R(1.5, p, 3)),
    poly(
      [
        [9.5, 9.5],
        [14.5, 9.5],
        [13, 12.5],
        [11, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 12.5L12 18.5'),
    path('M8 18c-1-2-3-2.5-4.5-1'),
    path('M16 18c1-2 3-2.5 4.5-1'),
    path('M2.5 21L21.5 21'),
  ],
  'press-brake': (p) => [
    poly(
      [
        [7, 2.5],
        [17, 2.5],
        [17, 7],
        [12, 13],
        [7, 7],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [2.5, 9.5],
        [12, 15.5],
        [21.5, 9.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [3, 15],
        [8, 15],
        [12, 18],
        [16, 15],
        [21, 15],
        [21, 21.5],
        [3, 21.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'sheet-roller': (p) => [
    round(7, 16.5, 3.5, p),
    round(17, 16.5, 3.5, p),
    round(12, 6.5, 3.5, p),
    path('M2.5 9C7 13 17 13 21.5 9'),
  ],
  'shear-machine': (p) => [
    poly(
      [
        [3, 2.5],
        [17, 2.5],
        [17, 11],
        [3, 7.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(3, 13.5, 13, 8, R(1, p, 4)),
    path('M14 13.5L19 13.5'),
    path('M19.5 15.5L21.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'welding-rod-holder': P(4, ['clamp'], press([1, 2], [12.95, 10.97], 0.8)),
  'ground-clamp': P(4, ['clamp'], press(0, [10.37, 6.56], 0.8)),
  'welder-machine': P(6, ['weld'], pop([2, 3], [12, 11.5], 0.15)),
  'cutting-torch': P(5, ['burn'], flicker(4, [4.85, 11])),
  'plasma-cutter': P(4, ['arc'], flicker(2, [5.5, 14])),
  'laser-cutter': P(6, ['cut'], rattle([0, 1, 2, 4, 5], [12, 12.25], 1)),
  'waterjet-cutter': P(6, ['spray'], pop([3, 4], [12, 18], 0.15)),
  'press-brake': P(3, ['press'], press(0, [12, 2.5], 1.2)),
  'sheet-roller': P(4, ['roll'], swing([0, 1, 2], [12, 11.5], 10)),
  'shear-machine': P(4, ['shear'], press(0, [10, 2.5], 1.2)),
}
