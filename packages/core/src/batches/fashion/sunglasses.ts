// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  sunglasses: 'fashion',
  'clothes-hanger': 'fashion',
  'sewing-machine': 'fashion',
  'needle-thread': 'fashion',
  'thread-spool': 'fashion',
  'button-sewing': 'fashion',
  'yarn-ball': 'fashion',
  'knitting-needles': 'fashion',
  mannequin: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  sunglasses: () => [
    path('M3.5 10L10.5 10L10.5 12.5C10.5 18.5 3.5 18.5 3.5 12.5Z'),
    path('M13.5 10L20.5 10L20.5 12.5C20.5 18.5 13.5 18.5 13.5 12.5Z'),
    path('M10.5 11C11.5 9.5 12.5 9.5 13.5 11'),
    path('M3.5 10L2.5 7.5'),
    path('M20.5 10L21.5 7.5'),
  ],
  'clothes-hanger': (p) => [
    path('M9 7.5C9 3 15 3 15 7C15 9 12 9.5 12 12.55'),
    poly(
      [
        [12, 12],
        [21.5, 19.5],
        [2.5, 19.5],
      ],
      [2, 2, 2],
      p,
    ),
  ],
  'sewing-machine': (p) => [
    path('M3 6.5L19 6.5C20 6.5 21 7.5 21 8.5L21 17L17 17L17 10.5L9 10.5L9 12L4 12C3.5 12 3 11.5 3 11Z'),
    rect(3, 17, 18, 4, R(1, p, 2)),
    path('M6 12L6 15'),
    round(18, 4.5, 2, p),
  ],
  'needle-thread': (p) => [
    poly(
      [
        [19.65, 2.19],
        [22.48, 5.02],
        [16.47, 11.03],
        [13.64, 8.2],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M3 21L15.2 9.8'),
    path('M3.5 8C6 2.5 14 2.5 18 7S21.5 14 17 15.5S12.5 19 15.5 21'),
  ],
  'thread-spool': (p) => [
    rect(5, 3, 14, 3.5, R(1, p, 1.75)),
    rect(5, 17.5, 14, 3.5, R(1, p, 1.75)),
    rect(7.5, 6.5, 9, 11, 0),
    path('M7.5 9.5L16.5 11'),
    path('M7.5 13L16.5 14.5'),
  ],
  'button-sewing': (p) => [
    round(12, 12, 9, p),
    round(9.5, 9.5, 1, p),
    round(14.5, 9.5, 1, p),
    round(9.5, 14.5, 1, p),
    round(14.5, 14.5, 1, p),
  ],
  'yarn-ball': (p) => [
    round(11, 11, 8, p),
    path('M4.85 5.88C10 7 15 12 15.65 17.51'),
    path('M3.27 13.06C7.5 13 10.5 15 11.5 19'),
    path('M11 3c4 2 7 6 8 9'),
    path('M16.66 16.66C18 20 19 20 21 20'),
  ],
  'knitting-needles': (p) => [
    round(4.5, 4, 1.5, p),
    round(19.5, 4, 1.5, p),
    path('M5.7 4.9L16.5 11'),
    path('M18.3 4.9L7.5 11'),
    round(12, 15, 6, p),
    path('M6.36 12.95C11 13 15 16 15.75 19.69M6 15.5C9 15.5 11.5 18 12 21'),
  ],
  mannequin: () => [
    path(
      'M10 3L14 3L14 5.5C17 5.5 18.5 7 18.5 9C18.5 11 16.5 12 16.5 14C16.5 15.5 17.5 16.5 17.5 18L6.5 18C6.5 16.5 7.5 15.5 7.5 14C7.5 12 5.5 11 5.5 9C5.5 7 7 5.5 10 5.5Z',
    ),
    path('M12 18L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  sunglasses: P(5, ['lift'], lift(ALL, [12, 17], 1)),
  'clothes-hanger': P(2, ['swing'], swing(ALL, [12, 4.06], 8)),
  'sewing-machine': P(4, ['rattle'], press(2, [6, 12], 1.5)),
  'needle-thread': P(3, ['swing'], swing(ALL, [12.33, 12.01], 6)),
  'thread-spool': P(5, ['swing'], swing(ALL, [12, 12], 10)),
  'button-sewing': P(5, ['swing'], swing(ALL, [12, 12], 15)),
  'yarn-ball': P(5, ['swing'], swing(ALL, [12, 11.5], 12)),
  'knitting-needles': P(6, ['swing'], swing([0, 1, 2, 3], [12, 9], 6)),
  mannequin: P(3, ['swing'], swing(ALL, [12, 21.5], 5)),
}
