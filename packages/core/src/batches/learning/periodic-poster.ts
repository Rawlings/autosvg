// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'periodic-poster': 'learning',
  'museum-display-plinth': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'periodic-poster': (p) => [
    rect(2.5, 3.5, 19, 17, R(2, p, 8.5)),
    path('M5.5 8L8.5 8L8.5 12L15.5 12L15.5 8L18.5 8L18.5 16.5L5.5 16.5Z'),
    path('M5.5 12L8.5 12'),
    path('M15.5 12L18.5 12'),
    path('M10 12L10 16.5'),
    path('M14 12L14 16.5'),
  ],
  'museum-display-plinth': (p) => [
    rect(6, 12, 12, 2.5, R(0.5, p, 1.25)),
    path('M7.5 14.5L7.5 19'),
    path('M16.5 14.5L16.5 19'),
    rect(5, 19, 14, 2.5, R(0.5, p, 1.25)),
    path('M10.5 3L13.5 3M10.5 3C10.5 5 8.5 5.5 8.5 8S10 12 12 12S15.5 10.5 15.5 8S13.5 5 13.5 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'periodic-poster': P(6, ['shine'], pop([1, 2, 3, 4, 5], [12, 12], 0.08)),
  'museum-display-plinth': P(5, ['shine'], pop(4, [12, 12], 0.08)),
}
