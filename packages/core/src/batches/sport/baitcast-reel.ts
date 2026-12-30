// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'baitcast-reel': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'baitcast-reel': (p) => [
    path('M2.5 21.5L21.5 21.5'),
    path('M10 18.5L10 21.5'),
    round(10, 12, 6.5, p),
    path('M10 12L16.84 6.11'),
    round(18.5, 5, 2, p),
    round(10, 12, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'baitcast-reel': P(6, ['swing'], swing([3, 4], [10, 12], 20)),
}
