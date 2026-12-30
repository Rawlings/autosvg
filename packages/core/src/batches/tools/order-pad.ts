// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'order-pad': 'tools',
  'waiter-friend': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'order-pad': (p) => [
    rect(3.5, 4.5, 12, 16.5, R(2, p, 6)),
    path('M6.5 3L6.5 6'),
    path('M12.5 3L12.5 6'),
    path('M6.5 11L12.5 11'),
    path('M6.5 15L10 15'),
    poly(
      [
        [18, 6],
        [21, 6],
        [21, 17],
        [19.5, 20],
        [18, 17],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'waiter-friend': (p) => [
    rect(3, 4, 17, 5, R(2.5, p, 2.5)),
    path('M11 9L11 10.5C13.5 11 13.5 12.5 11 13.25S8.5 15.25 11 16S13.5 18 11 18.75L11 20.5'),
    poly(
      [
        [17.5, 9],
        [20, 9],
        [21.5, 16],
        [18.5, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'order-pad': P(6, ['rattle'], rattle(5, [19.5, 19.39], 1)),
  'waiter-friend': P(3, ['swing'], swing(2, [18.5, 9], 15)),
}
