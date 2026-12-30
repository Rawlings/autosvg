// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { on, P, type PoseSpec, press, ramp, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'magnetic-door-lock': 'industry',
  'window-handle': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'magnetic-door-lock': (p) => [
    pline(
      [
        [2.5, 21.5],
        [2.5, 3],
        [21.5, 3],
        [21.5, 21.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(5.5, 3, 13, 4.5, R(1, p, 2.25)),
    path('M9 10L9 11.2M12 10L12 11.2M15 10L15 11.2'),
    rect(6.5, 13.5, 11, 3, R(0.8, p, 1.5)),
    pline(
      [
        [6, 21.5],
        [6, 16.5],
        [18, 16.5],
        [18, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'window-handle': (p) => [
    path('M12 8L12 6.5C12 1.8 4 1.8 4 6.5L4 17.5C4 22.2 12 22.2 12 17.5L12 12'),
    dot(8, 6),
    dot(8, 17.5),
    rect(6, 8, 13.5, 4, R(2, p, 2)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'magnetic-door-lock': P(5, ['press'], press([3, 4], [12, 17.5], 0.8)),
  'window-handle': withStates(
    P(4, ['swing', 'closed'], swing(3, [8, 10], -12), on(3, [8, 10], ramp(2, { r: 90 })), on(2, ramp(2, { a: -1 }))),
    ['closed'],
  ),
}
