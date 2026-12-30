// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'latte-art': 'drinks',
  cappuccino: 'drinks',
  'americano-glass': 'drinks',
  'iced-coffee': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'latte-art': (p) => [
    round(10.5, 12, 8, p),
    path('M10.5 16.5C7.5 14.5 6 12.5 7 10.5C8 9 10 9 10.5 10.5C11 9 13 9 14 10.5C15 12.5 13.5 14.5 10.5 16.5Z'),
    path('M17.9 9C22.5 8.5 22.5 15.5 17.9 15'),
  ],
  cappuccino: () => [
    path('M5.5 10L17.5 10L17.5 12.5C17.5 15.5 15 17.5 11.5 17.5C8 17.5 5.5 15.5 5.5 12.5Z'),
    path('M5.5 10C4.5 7.5 6.5 5.5 8.5 6C9 3.5 13 2.5 14.5 5C17 4.5 18.5 7.5 17.5 10'),
    path('M17.5 11C21.5 10.5 21.5 15 16.71 15.14'),
    path('M3.5 20.5L19.5 20.5'),
  ],
  'americano-glass': (p) => [
    poly(
      [
        [5, 7.5],
        [16, 7.5],
        [15, 20.5],
        [6, 20.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M5.4 11.5L15.6 11.5'),
    path('M15.8 10C20.5 9.5 20.5 16.5 15.3 16.5'),
    path('M8.5 2.5L8.5 5'),
    path('M12.5 2.5L12.5 5'),
  ],
  'iced-coffee': (p) => [
    poly(
      [
        [5.5, 7],
        [18.5, 7],
        [16.5, 21],
        [7.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [13, 7],
        [14.5, 2.5],
        [17, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [7.63, 11.46],
        [11.54, 10.63],
        [12.37, 14.54],
        [8.46, 15.37],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [13.09, 13.55],
        [16.95, 14.59],
        [15.91, 18.45],
        [12.05, 17.41],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'latte-art': P(3, ['swing'], swing(1, [10.5, 12.94], 8)),
  cappuccino: P(4, ['lift'], lift(1, [11.52, 10], 1)),
  'americano-glass': P(5, ['lift'], lift([3, 4], [10.5, 5], 1)),
  'iced-coffee': P(4, ['rattle'], rattle([2, 3], [12.27, 14.52], 0.8)),
}
