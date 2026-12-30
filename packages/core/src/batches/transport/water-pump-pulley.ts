// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'water-pump-pulley': 'transport',
  'thermostat-housing': 'transport',
  tailgate: 'transport',
  'running-board': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'water-pump-pulley': (p) => [
    round(12, 12, 9, p),
    round(12, 12, 6.5, p),
    path('M12 8.5C13.8 10.7 14.8 12 14.8 13.3A2.8 2.8 0 0 1 9.2 13.3C9.2 12 10.2 10.7 12 8.5Z'),
  ],
  'thermostat-housing': (p) => [
    rect(2.5, 16.5, 19, 4, R(2, p, 2)),
    dot(5.5, 18.5),
    dot(18.5, 18.5),
    path('M6.5 16.5C6.5 12.5 8.5 10 11.5 9.5L14 3.5L19 5.5L17 10.5C17.5 12 17.5 14 17.5 16.5'),
    path('M13 5.8L19 8.2'),
  ],
  tailgate: (p) => [
    poly(
      [
        [2.5, 5.5],
        [14, 5.5],
        [14, 13.5],
        [2.5, 13.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(8, 16, 2.5, p),
    poly(
      [
        [14, 13.5],
        [21, 12],
        [21.5, 14],
        [14.5, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M14 6.5L19.5 12.3'),
    path('M5 9L11.5 9'),
  ],
  'running-board': (p) => [
    path('M5 14.5L5 4.5C5 4 5.5 3.5 6 3.5L14 3.5L19 9.5L19 14.5Z'),
    path('M5 9.5L19 9.5'),
    path('M13.5 12L16 12'),
    rect(2.5, 18, 19, 3, R(1, p, 1.5)),
    path('M7 14.5L7 18M17 14.5L17 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'water-pump-pulley': P(3, ['spin'], swing(ALL, [12, 12], 25)),
  'thermostat-housing': P(5, ['hum'], rattle(ALL, [12, 20.5], 0.8)),
  tailgate: P(5, ['drop'], swing(2, [14, 13.5], 8)),
  'running-board': P(5, ['step'], press([3, 4], [12, 14.5], 1)),
}
