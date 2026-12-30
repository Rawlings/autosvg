// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  tarp: 'tools',
}

export const recipes: Record<string, Recipe> = {
  tarp: () => [
    path('M2.5 10.5L8 5.5L21.5 4C19 7 18.5 10 19.5 13.5C16 12.5 13 13 10 15C8 12 5.5 10.5 2.5 10.5Z'),
    path('M8 5.5L10 15'),
    path('M2.5 10.5L2.5 19'),
    path('M10 15L10 20.5'),
    path('M19.5 13.5L21.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  tarp: P(5, ['swing'], swing(ALL, [12, 20.5], 3)),
}
