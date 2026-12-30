// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'presser-foot': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'presser-foot': (p) => [
    rect(6, 3, 5, 7, R(1.5, p, 2.5)),
    path('M8.5 10L8.5 17.5'),
    path('M3 13.5C3.5 16.5 5 17.5 8 17.5L17.5 17.5'),
    path('M17 3L17 14'),
    round(17, 14.5, 0.5, p),
    path('M4 21L7 21'),
    path('M10.5 21L13.5 21'),
    path('M17 21L20 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'presser-foot': P(
    8,
    ['press'],
    on([3, 4], [17, 9], pulse(1, { y: 2 })),
    on([5, 6, 7], [12, 21], pulse(1, { t: 0.3, w: 0.6, x: 1 })),
  ),
}
