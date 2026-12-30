// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rack-oven': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'rack-oven': (p) => [
    rect(4, 2.5, 16, 18.5, R(2, p, 8)),
    path('M4 6.5L20 6.5'),
    path('M7 4.5L10 4.5M15.5 4.5L17 4.5'),
    rect(7, 9, 10, 9, R(1, p, 4.5)),
    path('M7 12h10M7 15h10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rack-oven': P(5, ['press'], press(4, [12, 13.5], 0.9)),
}
