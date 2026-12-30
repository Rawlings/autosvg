// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'suture-kit': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'suture-kit': (p) => [
    path('M3.5 11C3.5 7 7 3.5 11 3.5S18.5 7 18.5 11'),
    round(18.5, 12.5, 1.5, p),
    path('M18.5 14C18.5 16 17.5 17.5 15.5 18'),
    path('M3 18L21 18'),
    path('M6 15.5L6 20.5'),
    path('M10.5 15.5L10.5 20.5'),
    path('M15 15.5L15 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'suture-kit': P(7, ['swing'], swing([0, 1, 2], [11.75, 10.75], 10)),
}
