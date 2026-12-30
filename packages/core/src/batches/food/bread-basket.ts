// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bread-basket': 'food',
  'king-cake': 'food',
  'yule-log': 'food',
  'birthday-cake': 'food',
  'cake-slice': 'food',
  toast: 'food',
}

export const recipes: Record<string, Recipe> = {
  'bread-basket': (p) => [
    poly(
      [
        [3, 12.5],
        [21, 12.5],
        [18.5, 20.5],
        [5.5, 20.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M4.27 16.5L19.73 16.5'),
    path('M5.5 12.5L5 7C4.8 3.5 9.2 3.5 9.2 7L9.5 12.5'),
    path('M11 12.5C11 6 18.5 6 18.5 12.5'),
    path('M13.8 9.5L15.8 11'),
  ],
  'king-cake': (p) => [
    rect(3, 13.5, 18, 7.5, R(2, p, 3.75)),
    path('M3 16C4.5 18.5 7.5 18.5 9 16C10.5 18.5 13.5 18.5 15 16C16.5 18.5 19.5 18.5 21 16'),
    poly(
      [
        [7, 10.5],
        [6, 4],
        [9.5, 6.5],
        [12, 3],
        [14.5, 6.5],
        [18, 4],
        [17, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'yule-log': (p) => [
    round(8, 15, 5.5, p),
    round(8, 15, 2, p),
    path('M8 9.5L18 9.5C20 9.5 21.5 12 21.5 15S20 20.5 18 20.5L8 20.5'),
    path('M16 9.5C15.5 7 14 5.5 11.5 6C11.8 8.5 13.3 9.8 16 9.5Z'),
    path('M16 9.5C16.5 7 18.5 5.5 21 6C20.7 8.5 19 9.8 16 9.5Z'),
    round(16, 5.5, 1.5, p),
  ],
  'birthday-cake': (p) => [
    rect(3.5, 11, 17, 9, R(2, p, 4.5)),
    path('M3.5 14.5C4.9 16.5 7.7 16.5 9.1 14.5C10.5 16.5 13.5 16.5 14.9 14.5C16.3 16.5 19.1 16.5 20.5 14.5'),
    path('M7.5 11L7.5 7.5'),
    path('M12 11L12 7.5'),
    path('M16.5 11L16.5 7.5'),
    dot(7.5, 4.5),
    dot(12, 4.5),
    dot(16.5, 4.5),
  ],
  'cake-slice': (p) => [
    path('M2.5 12L17 6C20 7.5 21.5 9.5 21.5 12L21.5 20.5L2.5 20.5Z'),
    path('M2.5 12L21.5 12'),
    path('M2.5 16.5L21.5 16.5'),
    round(16, 4.5, 2, p),
  ],
  toast: (p) => [
    path('M5.5 21L5.5 11C4 10.5 3 9 3 7.5C3 4.8 5.5 3 8.5 3L15.5 3C18.5 3 21 4.8 21 7.5C21 9 20 10.5 18.5 11L18.5 21Z'),
    poly(
      [
        [9.16, 8.45],
        [16.05, 9.66],
        [14.84, 16.55],
        [7.95, 15.34],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M10.5 17C10.5 18.5 10 19 11 19S11.8 18 11.93 16.04'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bread-basket': P(5, ['settle'], press(ALL, [12, 20.5], 1)),
  'king-cake': P(3, ['crown'], lift(2, [12, 6.93], 1.2)),
  'yule-log': P(6, ['rattle'], rattle([3, 4, 5], [16.25, 9.54], 1)),
  'birthday-cake': P(8, ['flicker'], flicker([5, 6, 7], [12, 5])),
  'cake-slice': P(4, ['serve'], lift(ALL, [12, 11.5], 1)),
  toast: P(3, ['melt'], press([1, 2], [12, 13.84], 1)),
}
