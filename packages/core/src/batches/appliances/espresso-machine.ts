// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'espresso-machine': 'appliances',
  'moka-pot': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'espresso-machine': (p) => [
    rect(3.5, 3, 17, 18, R(2, p, 8.5)),
    path('M3.5 7.5L20.5 7.5'),
    poly(
      [
        [8.5, 7.5],
        [14.5, 7.5],
        [13.5, 11],
        [9.5, 11],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17 11L17 14'),
    path('M9 14L15 14L15 15.5C15 17 13.7 18 12 18S9 17 9 15.5Z'),
    path('M3.5 18L20.5 18'),
  ],
  'moka-pot': (p) => [
    poly(
      [
        [4.5, 3.5],
        [16.5, 3.5],
        [14, 12],
        [16, 21],
        [5, 21],
        [7, 12],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 12L14 12'),
    path('M16 5.5L17 5.5C19 5.5 19.5 7 19 8.5L17.5 12.5C17 13.5 16 14 14.5 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'espresso-machine': P(6, ['press'], press(3, [17, 11], 1)),
  'moka-pot': P(3, ['boil'], rattle(ALL, [11.93, 21], 0.8)),
}
