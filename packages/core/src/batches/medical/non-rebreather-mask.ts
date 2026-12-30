// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'non-rebreather-mask': 'medical',
  'spine-board': 'medical',
  'scoop-stretcher': 'medical',
  'cervical-collar': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'non-rebreather-mask': (p) => [
    path('M12 2.5C9.5 2.5 7 6 7 8.5C7 10.5 9.5 11 12 11S17 10.5 17 8.5C17 6 14.5 2.5 12 2.5Z'),
    rect(10, 11, 4, 2.5, R(0.5, p, 1.25)),
    path('M10 13.35C7 15.5 6 21.5 10 21.5L14 21.5C18 21.5 17 15.5 14 13.35'),
    path('M2.5 5.5L7.6 6'),
    path('M21.5 5.5L16.4 6'),
  ],
  'spine-board': (p) => [
    poly(
      [
        [16.6, 1.75],
        [22.25, 7.4],
        [7.4, 22.25],
        [1.75, 16.6],
      ],
      [3, 3, 3, 3],
      p,
    ),
    path('M9.17 5.17L14.83 10.83'),
    path('M9.17 9.17L14.83 14.83'),
    path('M9.17 13.17L14.83 18.83'),
    path('M11.29 3.79L12.92 5.43'),
    path('M11.08 18.57L12.71 20.21'),
  ],
  'scoop-stretcher': (p) => [
    poly(
      [
        [10.5, 2.5],
        [8, 2.5],
        [4.5, 6],
        [4.5, 18],
        [8, 21.5],
        [10.5, 21.5],
        [10.5, 17.5],
        [8, 16],
        [8, 8],
        [10.5, 6.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [13.5, 2.5],
        [16, 2.5],
        [19.5, 6],
        [19.5, 18],
        [16, 21.5],
        [13.5, 21.5],
        [13.5, 17.5],
        [16, 16],
        [16, 8],
        [13.5, 6.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M10.5 4.5L13.5 4.5'),
    path('M10.5 19.5L13.5 19.5'),
  ],
  'cervical-collar': (p) => [
    path(
      'M3.5 8C7 8 7 4.5 9 4.5C10.5 4.5 10 7 12 7S13.5 4.5 15 4.5C17 4.5 17 8 20.5 8L20.5 17C17 17 16 20 12 20S7 17 3.5 17Z',
    ),
    round(12, 13.5, 2.5, p),
    path('M3.5 12.5L6.5 12.5'),
    path('M17.5 12.5L20.5 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'non-rebreather-mask': P(5, ['boil'], rattle(2, [12, 13.35], 0.8)),
  'spine-board': P(6, ['lift'], lift(ALL, [12, 21.01], 1)),
  'scoop-stretcher': P(4, ['press'], press(0, [4.5, 12], 0.8), press(1, [19.5, 12], 0.8)),
  'cervical-collar': P(4, ['press'], press(ALL, [12, 12.25], 0.8)),
}
