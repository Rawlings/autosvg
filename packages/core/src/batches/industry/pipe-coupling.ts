// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pipe-coupling': 'industry',
  'pipe-reducer': 'industry',
  'pipe-cross': 'industry',
  'pipe-flange': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'pipe-coupling': (p) => [
    rect(7.5, 6, 9, 12, R(1.5, p, 4.5)),
    path('M7.5 9L2.5 9L2.5 15L7.5 15'),
    path('M16.5 9L21.5 9L21.5 15L16.5 15'),
    path('M12 6L12 18'),
  ],
  'pipe-reducer': (p) => [
    rect(3, 3.5, 4, 17, R(1, p, 2)),
    path('M7 6L9 6L15 9.5L17 9.5'),
    path('M7 18L9 18L15 14.5L17 14.5'),
    rect(17, 7.5, 4, 9, R(1, p, 2)),
  ],
  'pipe-cross': (p) => [
    rect(8, 2.5, 8, 3, R(1, p, 1.5)),
    rect(8, 18.5, 8, 3, R(1, p, 1.5)),
    rect(2.5, 8, 3, 8, R(1, p, 1.5)),
    rect(18.5, 8, 3, 8, R(1, p, 1.5)),
    path(
      'M9.5 5.5L9.5 9.5L5.5 9.5M14.5 5.5L14.5 9.5L18.5 9.5M9.5 18.5L9.5 14.5L5.5 14.5M14.5 18.5L14.5 14.5L18.5 14.5',
    ),
  ],
  'pipe-flange': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 4, p),
    dot(12, 5.5),
    dot(12, 18.5),
    dot(5.5, 12),
    dot(18.5, 12),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pipe-coupling': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'pipe-reducer': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'pipe-cross': P(5, ['swing'], swing(ALL, [12, 12], 8)),
  'pipe-flange': P(6, ['swing'], swing(ALL, [12, 12], 20)),
}
