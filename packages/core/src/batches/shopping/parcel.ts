// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  parcel: 'shopping',
  'open-box': 'shopping',
  'stacked-boxes': 'shopping',
  pallet: 'shopping',
  'pallet-jack': 'shopping',
  'shipping-container': 'shopping',
  'hand-truck': 'shopping',
  'conveyor-belt': 'shopping',
  warehouse: 'shopping',
}

export const recipes: Record<string, Recipe> = {
  parcel: (p) => [
    poly(
      [
        [12, 2.5],
        [20.5, 7],
        [20.5, 17],
        [12, 21.5],
        [3.5, 17],
        [3.5, 7],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3.64, 7.09],
        [12, 11.5],
        [20.36, 7.09],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 11.37L12 21.37'),
    pline(
      [
        [6.5, 5.5],
        [15, 10],
        [15, 14],
        [18, 12.5],
        [18, 8.5],
        [9.43, 3.86],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'open-box': (p) => [
    poly(
      [
        [5, 10],
        [19, 10],
        [19, 19],
        [5, 19],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [5.44, 10.44],
        [2.5, 6],
        [8, 4.5],
        [12, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [18.56, 10.44],
        [21.5, 6],
        [16, 4.5],
        [12, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'stacked-boxes': (p) => [
    rect(3, 12.5, 8.5, 8, R(1.5, p, 4)),
    rect(12.5, 12.5, 8.5, 8, R(1.5, p, 4)),
    rect(8, 3.5, 8.5, 9, R(1.5, p, 4.25)),
    path('M12 3.5L12 6.5'),
    path('M7.25 12.5L7.25 15'),
    path('M16.75 12.5L16.75 15'),
  ],
  pallet: (p) => [
    path('M6.5 6.5L21.5 6.5L17.5 12.5L2.5 12.5Z'),
    path('M11.5 6.5L7.5 12.5'),
    path('M16.5 6.5L12.5 12.5'),
    poly(
      [
        [2.5, 12.5],
        [17.5, 12.5],
        [17.5, 17.5],
        [14, 17.5],
        [14, 15],
        [11.75, 15],
        [11.75, 17.5],
        [8.25, 17.5],
        [8.25, 15],
        [6, 15],
        [6, 17.5],
        [2.5, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [17.35, 17.35],
        [21.5, 11.5],
        [21.5, 6.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'pallet-jack': (p) => [
    path('M3 4L6.5 4'),
    path('M4.75 4L6.5 12'),
    rect(4.5, 12, 5, 6, R(1.5, p, 2.5)),
    path('M9.5 16.5L21 16.5'),
    round(7, 19.5, 1.5, p),
    round(18.5, 18.5, 2, p),
  ],
  'shipping-container': (p) => [
    rect(3, 6, 18, 12, R(1, p, 6)),
    path('M7 9L7 15'),
    path('M10.5 9L10.5 15'),
    path('M14 9L14 15'),
    path('M17 9L17 15'),
  ],
  'hand-truck': (p) => [
    pline(
      [
        [4.5, 3],
        [7, 3],
        [9, 17.5],
        [20, 17.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(11, 8.5, 8, 9, R(1, p, 4)),
    round(9, 19, 2, p),
  ],
  'conveyor-belt': (p) => [
    rect(2.5, 11.5, 19, 5, R(2.5, p, 2.5)),
    dot(7, 14),
    dot(17, 14),
    path('M7 16.5L7 20M17 16.5L17 20'),
    rect(4, 4, 6.5, 7.5, R(1, p, 3.25)),
    rect(14, 6.5, 5.5, 5, R(1, p, 2.5)),
  ],
  warehouse: (p) => [
    pline(
      [
        [3, 20.5],
        [3, 9],
        [12, 3.5],
        [21, 9],
        [21, 20.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    rect(7, 15.5, 5, 5, R(0.5, p, 2.5)),
    rect(12, 15.5, 5, 5, R(0.5, p, 2.5)),
    rect(9.5, 10.5, 5, 5, R(0.5, p, 2.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  parcel: P(4, ['bounce'], lift(ALL, [12, 21.37], 1)),
  'open-box': P(3, ['pop'], pop(ALL, [12, 19], 0.1)),
  'stacked-boxes': P(6, ['lift'], lift([2, 3], [12.25, 8], 1.2)),
  pallet: P(5, ['press'], press(ALL, [12, 17.5], 0.8)),
  'pallet-jack': P(6, ['lift'], lift(ALL, [12, 21], 1)),
  'shipping-container': P(5, ['rattle'], rattle(ALL, [12, 18], 0.8)),
  'hand-truck': P(3, ['swing'], swing(ALL, [9, 19], 6)),
  'conveyor-belt': P(6, ['rattle'], rattle([4, 5], [11.75, 11.5], 0.8)),
  warehouse: P(4, ['press'], press(3, [12, 15.5], 0.8)),
}
