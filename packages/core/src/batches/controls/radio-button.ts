// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, ramp, withStates } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'radio-button': 'controls',
  'dropdown-menu': 'controls',
}

export const recipes: Record<string, Recipe> = {
  'radio-button': (p) => [round(12, 12, 8.5, p), round(12, 12, 3.5, p)],
  'dropdown-menu': (p) => [
    rect(3, 3, 18, 6.5, R(2, p, 3.25)),
    pline(
      [
        [14.5, 5.5],
        [16.5, 7],
        [18.5, 5.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    rect(3, 12.5, 18, 8.5, R(2, p, 4.25)),
    path('M6.5 15.5L14 15.5'),
    path('M6.5 18L12 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'radio-button': withStates(P(2, ['select', 'off'], pop(1, [12, 12], 0.15), on(1, ramp(2, { a: -1 }))), ['off']),
  'dropdown-menu': P(5, ['drop'], lift([2, 3, 4], [12, 16.75], 1)),
}
