// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, on, P, type PoseSpec, ramp, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'robot-arm-gripper': 'industry',
  'humanoid-robot': 'industry',
  'robot-dog': 'industry',
  'welding-robot': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'robot-arm-gripper': (p) => [
    path('M12 2.5L12 8'),
    rect(7.5, 8, 9, 4, R(1.5, p, 2)),
    path('M9 12L7 15.5L7 18L10 21.5'),
    path('M15 12L17 15.5L17 18L14 21.5'),
  ],
  'humanoid-robot': (p) => [
    rect(8, 2.5, 8, 6.5, R(2, p, 3.25)),
    dot(10.5, 6),
    dot(13.5, 6),
    rect(8, 11.5, 8, 6, R(1.5, p, 3)),
    path('M8 12.5L4.5 16.5M16 12.5L19.5 16.5'),
    path('M10 17.5L10 21.5M14 17.5L14 21.5'),
  ],
  'robot-dog': (p) => [
    rect(3, 3.5, 6, 5, R(1.5, p, 2.5)),
    rect(7, 10.5, 11.5, 4.5, R(2, p, 2.25)),
    path('M7 8.5L8.5 10.5'),
    path('M9.5 15L7.5 17.75L9.5 20.5'),
    path('M17 15L15 17.75L17 20.5'),
    path('M18.29 11.61L21 8'),
  ],
  'welding-robot': (p) => [
    rect(2.5, 16.5, 8, 4, R(1, p, 2)),
    pline(
      [
        [6.5, 16.5],
        [4, 9.5],
        [10.5, 3.5],
        [17, 5.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M17 5.5L17 10'),
    path('M17 13.5L17 16M14.5 12.5L12.5 14.5M19.5 12.5L21.5 14.5'),
    path('M13 19.5L21.5 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'robot-arm-gripper': withStates(
    P(
      4,
      ['rattle', 'open'],
      swing(2, [9, 12], -8),
      swing(3, [15, 12], 8),
      on(2, [9, 12], ramp(2, { r: 25 })),
      on(3, [15, 12], ramp(2, { r: -25 })),
    ),
    ['open'],
  ),
  'humanoid-robot': P(6, ['swing'], swing(4, [12, 12.5], 8)),
  'robot-dog': P(6, ['swing'], swing(5, [18.5, 11.5], 20)),
  'welding-robot': P(5, ['flicker'], flicker(3, [17, 11])),
}
