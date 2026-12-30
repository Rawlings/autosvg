// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'split-unit-indoor': 'appliances',
  'condenser-unit': 'appliances',
  'rooftop-unit': 'appliances',
  chiller: 'appliances',
  'air-handler': 'appliances',
  'cassette-air-unit': 'appliances',
  'window-air-unit': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'split-unit-indoor': (p) => [
    rect(2.5, 4, 19, 9, R(2.5, p, 4.5)),
    path('M5.5 10L18.5 10'),
    path('M7 16c0 2-1 2.5-2 3.5M12 16v4.5M17 16c0 2 1 2.5 2 3.5'),
  ],
  'condenser-unit': (p) => [
    rect(2.5, 3.5, 19, 15, R(2, p, 7.5)),
    round(9.5, 11, 4.5, p),
    path('M9.5 6.5L9.5 15.5M5 11L14 11'),
    path('M17.5 7.5L17.5 14.5'),
    path('M6 18.5L6 21M18 18.5L18 21'),
  ],
  'rooftop-unit': (p) => [
    rect(3, 7.5, 18, 10, R(1.5, p, 5)),
    path('M5.5 7.5L5.5 4L10.5 4L10.5 7.5M13.5 7.5L13.5 4L18.5 4L18.5 7.5'),
    path('M14 11L18 11M14 14L18 14'),
    rect(6, 10.5, 4.5, 4, R(0.5, p, 2)),
    path('M2.5 20.5L21.5 20.5'),
  ],
  chiller: (p) => [
    rect(3, 8, 18, 13.5, R(2, p, 6.75)),
    poly(
      [
        [5, 8],
        [6.5, 3],
        [10, 3],
        [11.5, 8],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12.5, 8],
        [14, 3],
        [17.5, 3],
        [19, 8],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 11v7.5M8.75 12.9l6.5 3.7M15.25 12.9l-6.5 3.7'),
  ],
  'air-handler': (p) => [
    rect(4.5, 5, 15, 14, R(2, p, 7)),
    path('M4.5 8.5h-2v7h2M19.5 8.5h2v7h-2'),
    round(14, 12, 3, p),
    path('M8 8l1.5 2L8 12l1.5 2L8 16'),
    dot(14, 12),
  ],
  'cassette-air-unit': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    path('M8 6.25h8M8 17.75h8M6.25 8v8M17.75 8v8'),
    rect(9.5, 9.5, 5, 5, R(1, p, 2.5)),
  ],
  'window-air-unit': (p) => [
    rect(3, 2.5, 18, 19, R(2, p, 9)),
    path('M3 11.5L21 11.5'),
    path('M12 2.5L12 11.5'),
    path('M6.5 15h7M6.5 18h7'),
    round(17.5, 16.5, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'split-unit-indoor': P(3, ['flicker'], flicker(2, [12, 18])),
  'condenser-unit': P(5, ['turn'], swing(2, [9.5, 11], 45)),
  'rooftop-unit': P(5, ['hum'], rattle([0, 1, 2, 3], [12, 17.5], 0.8)),
  chiller: P(4, ['hum'], rattle(ALL, [12, 21.5], 0.8)),
  'air-handler': P(5, ['turn'], swing([2, 4], [14, 12], 30)),
  'cassette-air-unit': P(3, ['flicker'], flicker(1, [12, 12])),
  'window-air-unit': P(5, ['hum'], rattle([3, 4], [12.5, 16.5], 0.8)),
}
