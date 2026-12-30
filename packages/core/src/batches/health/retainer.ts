// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  retainer: 'health',
}

export const recipes: Record<string, Recipe> = {
  retainer: () => [
    path('M3.5 20L3.5 12C3.5 1 20.5 1 20.5 12L20.5 20L16.5 20L16.5 13C16.5 7 7.5 7 7.5 13L7.5 20Z'),
    path('M3.5 15.5C6 15.5 5 9 12 9S18 15.5 20.5 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  retainer: P(2, ['press'], press(ALL, [12, 11.88], 1)),
}
