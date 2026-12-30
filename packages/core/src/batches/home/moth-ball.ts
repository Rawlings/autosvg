// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pulse, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'moth-ball': 'home',
}

export const recipes: Record<string, Recipe> = {
  'moth-ball': (p) => [
    path(
      'M12 6.5L3 3.5C2.5 7.5 4.5 11.5 8 11.5C10 11.5 11.5 11 12 10C12.5 11 14 11.5 16 11.5C19.5 11.5 21.5 7.5 21 3.5Z',
    ),
    path('M12 6.5L12 12.5'),
    path('M12 6.5L9.5 2.8'),
    path('M12 6.5L14.5 2.8'),
    round(8, 18, 3, p),
    round(16, 18, 3, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'moth-ball': P(
    6,
    ['flutter'],
    swing([0, 1, 2, 3], [12, 8], 6),
    on([4, 5], [12, 18], pulse(1, { t: 0.3, w: 0.6, y: -0.8 })),
  ),
}
