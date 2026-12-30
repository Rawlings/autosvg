// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'line-follower-robot': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'line-follower-robot': (p) => [
    rect(7.5, 7, 9, 9.5, R(2.5, p, 4.5)),
    rect(3.5, 9, 4, 6, R(1, p, 2)),
    rect(16.5, 9, 4, 6, R(1, p, 2)),
    dot(10.5, 10),
    dot(13.5, 10),
    path('M12 2.5L12 7'),
    path('M12 16.5C12 19 8 19 8 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'line-follower-robot': P(7, ['rattle'], rattle([0, 1, 2, 3, 4], [12, 11.75], 1)),
}
