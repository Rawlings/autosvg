// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, pop, ramp, withStates } from '../../poses/dsl.ts'
import { pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'unread-badge': 'status',
}

export const recipes: Record<string, Recipe> = {
  'unread-badge': (p) => [
    pline(
      [
        [12, 5],
        [3.5, 5],
        [3.5, 21],
        [19.5, 21],
        [19.5, 12.5],
      ],
      [0, 3.5, 3.5, 3.5, 0],
      p,
    ),
    round(17.5, 7, 3.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'unread-badge': withStates(
    P(2, ['alert', 'read'], pop(1, [17.5, 7], 0.15), on(1, ramp(2, { a: -1 }))),
    ['read'],
    ['M11.5 5L16 5A3.5 3.5 0 0 1 19.5 8.5L19.5 13'],
  ),
}
