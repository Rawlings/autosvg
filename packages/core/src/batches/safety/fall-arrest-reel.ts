// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fall-arrest-reel': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'fall-arrest-reel': (p) => [
    round(12, 4.5, 2, p),
    round(12, 12, 6, p),
    round(12, 12, 2, p),
    path('M12 18L12 19'),
    path('M12 19C14.5 19 14 21.5 12 21.5S10.5 20.5 10.8 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fall-arrest-reel': P(5, ['drop'], swing(ALL, [12, 2.5], 6)),
}
