// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'damper-blade': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'damper-blade': (p) => [
    path('M2.5 6.5L21.5 6.5'),
    path('M2.5 20.5L21.5 20.5'),
    round(12, 13.5, 2, p),
    path('M13.41 12.09L17.5 8M10.59 14.91L6.5 19'),
    path('M12 6.5L12 4L16 4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'damper-blade': P(5, ['turn'], swing([2, 3], [12, 13.5], 30)),
}
