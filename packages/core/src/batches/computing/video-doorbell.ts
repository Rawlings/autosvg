// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'video-doorbell': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'video-doorbell': (p) => [
    rect(5, 2.5, 11, 19, R(3.5, p, 5.5)),
    round(10.5, 8, 2.5, p),
    round(10.5, 16.5, 2, p),
    path('M9 12.2L12 12.2'),
    path('M18.5 5.5c1.5 1.5 1.5 3.5 0 5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'video-doorbell': P(5, ['pop'], pop(2, [10.5, 16.5], -0.2)),
}
