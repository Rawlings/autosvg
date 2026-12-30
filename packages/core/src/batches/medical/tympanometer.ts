// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  tympanometer: 'medical',
}

export const recipes: Record<string, Recipe> = {
  tympanometer: (p) => [
    rect(3, 4, 13, 16, R(2.5, p, 6.5)),
    path('M5.5 12.5c2.5 0 2.5-5 4-5s1.5 5 4 5'),
    path('M6 16.5L13 16.5'),
    path('M16 16h1.5a2 2 0 0 0 2-2v-3'),
    poly(
      [
        [18, 7],
        [21, 7],
        [21, 11],
        [18, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  tympanometer: P(5, ['lift'], lift([3, 4], [18.5, 11.5], 1)),
}
