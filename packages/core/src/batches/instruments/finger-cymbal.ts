// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'finger-cymbal': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'finger-cymbal': (p) => [
    path('M2.5 17C2.5 12 13.5 12 13.5 17S2.5 22 2.5 17Z'),
    path('M10.5 7C10.5 2 21.5 2 21.5 7S10.5 12 10.5 7Z'),
    round(8, 16.5, 1.5, p),
    round(16, 6.5, 1.5, p),
    path('M8 15C7 11 11 12 12 11s0-6 4-6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'finger-cymbal': P(5, ['rattle'], press([0, 2], [8, 17], 0.6), press([1, 3], [16, 7], -0.6)),
}
