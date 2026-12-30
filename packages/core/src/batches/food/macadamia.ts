// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  macadamia: 'food',
}

export const recipes: Record<string, Recipe> = {
  macadamia: (p) => [
    round(12, 10, 6.5, p),
    path('M5.5 10C3 11 2.5 12 2.5 13C2.5 17 6.5 20.5 12 20.5S21.5 17 21.5 13C21.5 12 21 11 18.5 10'),
    path('M9 7.5C9.5 6.5 10.5 5.7 11.5 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  macadamia: P(3, ['pop'], pop([0, 2], [12, 10], 0.1)),
}
