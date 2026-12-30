// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, on, P, type PoseSpec, ramp, withStates } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'induction-hob': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'induction-hob': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    round(9, 9.5, 3.5, p),
    round(16, 15, 2.5, p),
    path('M6 17.5L10 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'induction-hob': withStates(
    P(4, ['flicker', 'on'], flicker([1, 2], [12, 11.75]), on(1, [9, 9.5], ramp(2, { s: 0.12 }))),
    ['on'],
  ),
}
