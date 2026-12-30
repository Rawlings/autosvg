// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cat-tree': 'home',
  'pet-door': 'home',
}

export const recipes: Record<string, Recipe> = {
  'cat-tree': (p) => [
    path('M2.5 21.5L21.5 21.5'),
    rect(3.5, 14.5, 9, 7, R(1.5, p, 3.5)),
    path('M10 21.5V19.5C10 16.5 6 16.5 6 19.5V21.5'),
    rect(3, 8.5, 8, 2.5, R(1, p, 1.25)),
    rect(12, 2.5, 9, 2.5, R(1, p, 1.25)),
    path('M7 14.5V11M17 5V21.5'),
  ],
  'pet-door': (p) => [
    rect(4.5, 2.5, 15, 19, R(1.5, p, 7.5)),
    path('M8 21.5V16C8 10.8 16 10.8 16 16V21.5'),
    round(12, 8, 1.5, p),
    dot(9, 6.5),
    dot(12, 5),
    dot(15, 6.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cat-tree': P(6, ['sway'], swing(ALL, [12, 21.5], 3)),
  'pet-door': P(6, ['swing'], swing(1, [12, 12], 6)),
}
