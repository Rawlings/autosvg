// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, swing, wave } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'silkworm-cocoon': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'silkworm-cocoon': (p) => [
    rect(4, 5.5, 14, 9, R(4.5, p, 4.5)),
    path('M8 5.5C10 8 10 12 8 14.5'),
    path('M12.5 5.5C15 8 15 12 12.5 14.5'),
    path('M18 10C20.5 10 20.5 13 18 14.5S17 18.5 14 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'silkworm-cocoon': P(4, ['wriggle'], swing([0, 1, 2], [11, 10], 6), on(3, [16.94, 14.25], wave(1, { n: 2, x: 0.8 }))),
}
