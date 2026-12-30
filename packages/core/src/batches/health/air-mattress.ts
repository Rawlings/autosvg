// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'air-mattress': 'health',
}

export const recipes: Record<string, Recipe> = {
  'air-mattress': () => [
    path('M3 16L3 10C3 7 7.5 7 7.5 10C7.5 7 12 7 12 10C12 7 16.5 7 16.5 10C16.5 7 21 7 21 10L21 16Z'),
    path('M3 13L21 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'air-mattress': P(2, ['press'], press(ALL, [12, 16], 0.8)),
}
