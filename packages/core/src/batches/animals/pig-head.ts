// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pig-head': 'animals',
}

export const recipes: Record<string, Recipe> = {
  'pig-head': (p) => [
    path(
      'M7 6C10 4.5 14 4.5 17 6L21 3.5C21.5 7 20.5 9 19 10C20 11.5 20 13 20 14C20 18.5 16.5 21 12 21S4 18.5 4 14C4 13 4 11.5 5 10C3.5 9 2.5 7 3 3.5Z',
    ),
    rect(8.5, 13, 7, 5, R(2.5, p, 2.5)),
    dot(11, 15.5),
    dot(13, 15.5),
    dot(8.5, 10.5),
    dot(15.5, 10.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pig-head': P(6, ['pop'], pop([1, 2, 3], [12, 15.5], 0.15)),
}
