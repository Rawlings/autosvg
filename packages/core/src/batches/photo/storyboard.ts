// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, stagger } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  storyboard: 'photo',
}

export const recipes: Record<string, Recipe> = {
  storyboard: (p) => [
    rect(2.5, 3.5, 19, 17, R(2, p, 8.5)),
    rect(5.5, 7, 5, 5, R(0.5, p, 2.5)),
    rect(13.5, 7, 5, 5, R(0.5, p, 2.5)),
    path('M5.5 16L10.5 16'),
    path('M13.5 16L18.5 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  storyboard: P(5, ['sketch'], ...stagger([3, 4], { x: 1.2, y: 0 })),
}
