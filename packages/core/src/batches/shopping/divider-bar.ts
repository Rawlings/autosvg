// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'divider-bar': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'divider-bar': () => [path('M3 13L6 6.5L9 13Z'), path('M6 6.5L17.5 6.5L20.5 13L9 13'), path('M3 17.5L21 17.5')],
}

export const poses: Record<string, PoseSpec> = {
  'divider-bar': P(3, ['rattle'], rattle([0, 1], [11.75, 9.75], 0.8)),
}
