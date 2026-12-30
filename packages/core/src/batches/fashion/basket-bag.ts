// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'basket-bag': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'basket-bag': (p) => [
    poly(
      [
        [3, 9.5],
        [21, 9.5],
        [19, 21],
        [5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7.5 9.5C7.5 1 16.5 1 16.5 9.5'),
    path('M4 15.2L20 15.2'),
    path('M9 9.5L9 15.2'),
    path('M15 9.5L15 15.2'),
    path('M12 15.2L12 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'basket-bag': P(6, ['swing'], swing(ALL, [12, 3.13], 4)),
}
