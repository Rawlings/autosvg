// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ring-spinning-frame': 'industry',
  'warping-drum': 'industry',
  'jet-dyeing-machine': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'ring-spinning-frame': (p) => [
    rect(2.5, 3, 19, 3.5, R(1, p, 1.75)),
    path('M6 6.5L6 11M12 6.5L12 11M18 6.5L18 11'),
    poly(
      [
        [5, 11],
        [7, 11],
        [8.5, 18.5],
        [3.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [11, 11],
        [13, 11],
        [14.5, 18.5],
        [9.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17, 11],
        [19, 11],
        [20.5, 18.5],
        [15.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'warping-drum': (p) => [
    rect(2.5, 3.5, 3.5, 14, R(1.5, p, 1.75)),
    rect(18, 3.5, 3.5, 14, R(1.5, p, 1.75)),
    rect(6, 5.5, 12, 10, R(0.5, p, 5)),
    path('M6 9h12M6 12h12'),
    path('M4.2 17.5L4.2 21.5M19.8 17.5L19.8 21.5'),
  ],
  'jet-dyeing-machine': (p) => [
    rect(2.5, 11, 19, 8, R(4, p, 4)),
    path('M7 11L7 7C7 4.5 8.5 3.5 10.5 3.5L13.5 3.5C15.5 3.5 17 4.5 17 7L17 11'),
    round(7.5, 15, 2, p),
    path('M12 15C13 13.5 14 13.5 15 15S17 16.5 18 15'),
    path('M7 19L7 21.5M17 19L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ring-spinning-frame': P(6, ['spin'], rattle([2, 3, 4], [12, 14.75], 0.8), press(0, [12, 4.75], 0.8)),
  'warping-drum': P(5, ['turn'], rattle(3, [12, 10.5], 1.2), rattle(2, [12, 10.5], 0.8)),
  'jet-dyeing-machine': P(5, ['churn'], rattle(ALL, [12, 21.5], 0.8), rattle(3, [15, 15], 1)),
}
