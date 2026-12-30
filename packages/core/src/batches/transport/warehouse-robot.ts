// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, stagger } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'warehouse-robot': 'transport',
  'keep-dry-sign': 'transport',
  'stacking-limit-sign': 'transport',
  'customs-stamp': 'transport',
  'air-waybill': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'warehouse-robot': (p) => [
    rect(6.5, 2.5, 11, 9.5, R(1.5, p, 4.75)),
    path('M12 2.5L12 6'),
    path('M12 12L12 14.5'),
    rect(2.5, 14.5, 19, 6.5, R(3.2, p, 3.25)),
    dot(7, 18),
    dot(17, 18),
  ],
  'keep-dry-sign': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M6 13c0-3.6 2.7-5.5 6-5.5s6 1.9 6 5.5z'),
    path('M12 13v3.8c0 1.6-2.4 1.6-2.4 0'),
    path('M8.5 5.5L8 6.8'),
    path('M12.3 5L11.8 6.3'),
    path('M16 5.5L15.5 6.8'),
  ],
  'stacking-limit-sign': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M12 5L12 9.6M9.8 7.5L12 9.7L14.2 7.5'),
    path('M6.5 12L17.5 12'),
    rect(8, 12, 8, 6.5, R(1, p, 3.25)),
    path('M12 12L12 14.5'),
  ],
  'customs-stamp': (p) => [
    poly(
      [
        [2.68, 6.75],
        [19.51, 4.38],
        [21.32, 17.25],
        [4.49, 19.62],
      ],
      [3, 3, 3, 3],
      p,
    ),
    poly(
      [
        [11, 8],
        [13, 8],
        [13, 10.3],
        [16.5, 12.3],
        [16.5, 13.8],
        [13, 13],
        [13, 14.5],
        [14.2, 15.5],
        [14.2, 16.3],
        [12, 15.8],
        [9.8, 16.3],
        [9.8, 15.5],
        [11, 14.5],
        [11, 13],
        [7.5, 13.8],
        [7.5, 12.3],
        [11, 10.3],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'air-waybill': (p) => [
    rect(4.5, 2.5, 15, 19, R(2.5, p, 7.5)),
    poly(
      [
        [11, 5.5],
        [13, 5.5],
        [13, 8],
        [17, 10.3],
        [17, 12],
        [13, 11],
        [13, 13],
        [14.3, 14],
        [14.3, 15],
        [12, 14.5],
        [9.7, 15],
        [9.7, 14],
        [11, 13],
        [11, 11],
        [7, 12],
        [7, 10.3],
        [11, 8],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 18L16 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'warehouse-robot': P(6, ['lift'], lift([0, 1, 2], [12, 8.5], 1.2)),
  'keep-dry-sign': P(6, ['flicker'], ...stagger([3, 4, 5], { x: 0, y: 1 })),
  'stacking-limit-sign': P(5, ['press'], press([1, 2], [12, 12], 0.8)),
  'customs-stamp': P(2, ['press'], pop(ALL, [12, 12], 0.1)),
  'air-waybill': P(3, ['lift'], lift(1, [12, 10.2], 1)),
}
