// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'walk-in-closet': 'buildings',
  'kitchen-island': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'walk-in-closet': (p) => [
    rect(3, 3, 18, 18, R(1.5, p, 9)),
    path('M3 7.5L21 7.5'),
    path('M8 7.5L8 9.5L4.8 13L11.2 13L8 9.5'),
    path('M16 7.5L16 9.5L12.8 13L19.2 13L16 9.5'),
    path('M12 21L12 17'),
    path('M3 17L21 17'),
  ],
  'kitchen-island': (p) => [
    rect(2.5, 12, 19, 2.5, R(1, p, 1.25)),
    pline(
      [
        [4, 14.5],
        [4, 21],
        [20, 21],
        [20, 14.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 14.5L12 21'),
    path('M9 17L9 18.5M15 17L15 18.5'),
    path('M5 8C5 6 6.3 5 8 5S11 6 11 8Z'),
    path('M13 8C13 6 14.3 5 16 5S19 6 19 8Z'),
    path('M8 5L8 2.5'),
    path('M16 5L16 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'walk-in-closet': P(6, ['swing'], swing(2, [8, 7.5], 8), swing(3, [16, 7.5], 8)),
  'kitchen-island': P(8, ['swing'], swing([4, 6], [8, 2.5], 8), swing([5, 7], [16, 2.5], 8)),
}
