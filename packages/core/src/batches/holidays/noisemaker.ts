// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pop, pulse, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  noisemaker: 'holidays',
  'paper-garland': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  noisemaker: () => [
    path('M3.5 17L12 8C14 6 15.5 5 17.5 5A3 3 0 1 1 14.5 8C14.5 6.8 15.7 6 16.7 6.5'),
    path('M5.5 19L15.2 9.92'),
    path('M3.5 17L5.5 19'),
    path('M15.5 15L19 16'),
    path('M13.5 17.5L15 19.5'),
  ],
  'paper-garland': (p) => [
    path('M2.5 5C6.5 11 17.5 11 21.5 5'),
    path('M6 8L6 11'),
    path('M12 9.5L12 14.5'),
    path('M18 8L18 11'),
    round(6, 13.5, 2.5, p),
    round(12, 17, 2.5, p),
    round(18, 13.5, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  noisemaker: P(
    5,
    ['blow'],
    pop([0, 1], [3.5, 17], 0.08),
    on([3, 4], [16.25, 17.25], pulse(1, { t: 0.3, w: 0.5, s: 0.15 })),
  ),
  'paper-garland': P(7, ['sway'], swing([1, 4], [6, 8], 8), swing([2, 5], [12, 9.5], -8), swing([3, 6], [18, 8], 8)),
}
