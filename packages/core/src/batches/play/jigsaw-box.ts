// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'jigsaw-box': 'play',
}

export const recipes: Record<string, Recipe> = {
  'jigsaw-box': (p) => [
    rect(2.5, 5, 19, 4, R(1.5, p, 2)),
    path('M4 9L4 17.5C4 18.6 4.9 19.5 6 19.5L18 19.5C19.1 19.5 20 18.6 20 17.5L20 9'),
    path(
      'M9 12L11 12C10.1 10.6 10.9 9.7 12 9.7S13.9 10.6 13 12L15 12L15 13.5C16.4 12.6 17.3 13.4 17.3 14.5S16.4 16.4 15 15.5L15 16.5L9 16.5Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'jigsaw-box': P(3, ['lift'], lift(0, [12, 7], 1)),
}
