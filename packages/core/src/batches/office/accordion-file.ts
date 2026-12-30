// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'accordion-file': 'office',
}

export const recipes: Record<string, Recipe> = {
  'accordion-file': (p) => [
    rect(3, 10, 18, 10, R(2, p, 5)),
    path('M5 10L5 7L16 7L17.5 10'),
    path('M7 7L7 4L12 4L13.5 7'),
    path('M10 15L14 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'accordion-file': P(
    4,
    ['expand'],
    on(1, [11.25, 8.5], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
    on(2, [10.25, 5.5], pulse(1, { t: 0.3, w: 0.6, y: -1.2 })),
  ),
}
