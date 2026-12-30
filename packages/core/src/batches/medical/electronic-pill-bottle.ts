// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'electronic-pill-bottle': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'electronic-pill-bottle': (p) => [
    rect(6.5, 8.5, 11, 3, R(1, p, 1.5)),
    path('M7.5 11.5L7.5 19.5C7.5 20.7 8.3 21.5 9.5 21.5L14.5 21.5C15.7 21.5 16.5 20.7 16.5 19.5L16.5 11.5'),
    round(12, 16.5, 2.5, p),
    path('M9.5 5.5C11 4.3 13 4.3 14.5 5.5'),
    path('M7.5 3.5C10.3 2.1 13.7 2.1 16.5 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'electronic-pill-bottle': P(5, ['flicker'], flicker([3, 4], [12, 3.97])),
}
