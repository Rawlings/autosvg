// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'thermal-bag': 'shopping',
  'pickup-shelf': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'thermal-bag': (p) => [
    rect(3.5, 8, 17, 13, R(2.5, p, 6.5)),
    path('M8 8L8 5C8 4.2 8.7 3.5 9.5 3.5L14.5 3.5C15.3 3.5 16 4.2 16 5L16 8'),
    path('M3.5 11.5L20.5 11.5'),
    path('M10 14C9 15.5 11 16.5 10 18.5'),
    path('M14 14C13 15.5 15 16.5 14 18.5'),
  ],
  'pickup-shelf': (p) => [
    path('M3 3L3 21'),
    path('M21 3L21 21'),
    path('M3 11.5L21 11.5'),
    path('M3 19.5L21 19.5'),
    rect(6, 6, 5.5, 5.5, R(1, p, 2.75)),
    poly(
      [
        [12, 15],
        [18.5, 15],
        [18.5, 19.5],
        [12, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M13.5 15C13.5 13 17 13 17 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'thermal-bag': P(5, ['lift'], lift(ALL, [12, 21], 0.8)),
  'pickup-shelf': P(7, ['lift'], lift(4, [8.75, 8.75], 1)),
}
