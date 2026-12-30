// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tag-gun-fastener': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'tag-gun-fastener': (p) => [
    poly(
      [
        [9, 11.5],
        [15, 11.5],
        [19, 15],
        [19, 21],
        [5, 21],
        [5, 15],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 15, 1, p),
    path('M12 14C12 8 5 9 6 5.5S14 3 16.5 6'),
    path('M15 7.5L18 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tag-gun-fastener': P(
    4,
    ['snap'],
    swing([2, 3], [12, 15], 8),
    on(0, [12, 16.25], pulse(1, { t: 0.3, w: 0.6, s: 0.04 })),
  ),
}
