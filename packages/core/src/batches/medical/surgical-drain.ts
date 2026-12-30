// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, press, pulse, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'surgical-drain': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'surgical-drain': (p) => [
    path(
      'M7.5 10.5C10.5 8.5 13.5 8.5 16.5 10.5C18 11.5 19 14 19 16C19 19.5 16 21.5 12 21.5S5 19.5 5 16C5 14 6 11.5 7.5 10.5Z',
    ),
    rect(9.5, 6.5, 5, 2.5, R(0.5, p, 1.25)),
    path('M12 6.5C12 4 10.5 2.5 8 2.5S4 4 4 6L4 11'),
    path('M8.5 15L15.5 15'),
    path('M9.5 18L14.5 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'surgical-drain': P(
    5,
    ['drain'],
    press([0, 3, 4], [12, 21.5], 1),
    swing(2, [12, 6.5], -5),
    on([3, 4], [12, 16.5], pulse(1, { t: 0.3, w: 0.7, v: 0.15 })),
  ),
}
