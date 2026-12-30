// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'broadcast-microphone': 'sound',
  'shotgun-mic': 'sound',
  'studio-monitor': 'sound',
}

export const recipes: Record<string, Recipe> = {
  'broadcast-microphone': (p) => [
    rect(8, 2.5, 8, 12, R(4, p, 4)),
    path('M8 6.5L16 6.5'),
    path('M8 10.5L16 10.5'),
    path('M4.5 9C4.5 14 7.5 17.5 12 17.5S19.5 14 19.5 9'),
    path('M12 17.5L12 21.5'),
    path('M7.5 21.5L16.5 21.5'),
  ],
  'shotgun-mic': (p) => [
    poly(
      [
        [1.66, 13.08],
        [19.84, 2.58],
        [22.34, 6.92],
        [4.16, 17.42],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M11.68 8.45L13.18 11.05'),
    path('M14.71 6.7L16.21 9.3'),
    path('M17.75 4.95L19.25 7.55'),
    path('M10.24 13.91L12.5 21L9.5 21L7.71 15.37'),
  ],
  'studio-monitor': (p) => [
    rect(5, 2.5, 14, 19, R(2.5, p, 7)),
    round(12, 7, 1.5, p),
    round(12, 14.5, 4, p),
    dot(12, 14.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'broadcast-microphone': P(6, ['rattle'], rattle([0, 1, 2], [12, 8.5], 0.8)),
  'shotgun-mic': P(5, ['rattle'], rattle(ALL, [12, 12.16], 0.8)),
  'studio-monitor': P(4, ['pop'], pop([2, 3], [12, 14.5], 0.12)),
}
