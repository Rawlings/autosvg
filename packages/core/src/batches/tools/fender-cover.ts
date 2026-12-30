// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fender-cover': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'fender-cover': () => [
    path('M2.5 7L21.5 7L21.5 20L18 20A6 6 0 0 0 6 20L2.5 20Z'),
    path('M6 7L6 4.5'),
    path('M18 7L18 4.5'),
    path('M6 10.5L18 10.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fender-cover': P(
    4,
    ['drape'],
    on(ALL, [12, 4.5], pulse(1, { t: 0, w: 0.6, h: 0, y: 1 })),
    on(3, [12, 10.5], pulse(1, { t: 0.3, w: 0.6, y: 0.8 })),
  ),
}
