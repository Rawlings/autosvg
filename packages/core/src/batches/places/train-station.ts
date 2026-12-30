// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'train-station': 'places',
  'gas-station': 'places',
  'parking-sign': 'places',
  'stop-sign': 'places',
  'traffic-light': 'places',
  'roundabout-sign': 'places',
  'park-bench': 'places',
  'street-lamp': 'places',
  fountain: 'places',
  'picnic-table': 'places',
}

export const recipes: Record<string, Recipe> = {
  'train-station': (p) => [
    rect(7, 3, 10, 13, R(3, p, 5)),
    path('M7 9.5L17 9.5'),
    dot(9.5, 13),
    dot(14.5, 13),
    path('M8.66 15.68L5.5 21'),
    path('M15.34 15.68L18.5 21'),
    path('M7 18.5L17 18.5'),
  ],
  'gas-station': (p) => [
    pline(
      [
        [4, 21],
        [4, 5],
        [6, 3],
        [12, 3],
        [14, 5],
        [14, 21],
      ],
      [0, 2, 2, 2, 2, 0],
      p,
    ),
    path('M2.5 21L15.5 21'),
    rect(6.5, 6, 5, 4.5, R(1, p, 2.25)),
    path('M14 11L15.5 11A2 2 0 0 1 17.5 13L17.5 16.5A1.5 1.5 0 0 0 20.5 16.5L20.5 8.5L17.5 5.5'),
  ],
  'parking-sign': (p) => [rect(3.5, 3.5, 17, 17, R(3, p, 8.5)), path('M9 17L9 7L12.5 7A3 3 0 0 1 12.5 13L9 13')],
  'stop-sign': (p) => [
    poly(
      [
        [8.5, 2.5],
        [15.5, 2.5],
        [19.5, 6.5],
        [19.5, 13.5],
        [15.5, 17.5],
        [8.5, 17.5],
        [4.5, 13.5],
        [4.5, 6.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 10L15.5 10'),
    path('M12 17.5L12 21.5'),
  ],
  'traffic-light': (p) => [
    rect(7.5, 2.5, 9, 15, R(3, p, 4.5)),
    dot(12, 6),
    dot(12, 10),
    dot(12, 14),
    path('M12 17.5L12 21.5'),
  ],
  'roundabout-sign': (p) => [
    round(12, 12, 9.5, p),
    path('M12 7A5 5 0 0 1 16.5 10M16.8 14.5A5 5 0 0 1 11.8 17M7.5 14.5A5 5 0 0 1 7.7 9'),
    path('M14 11L16.5 10L17 7.5'),
    path('M13.5 14.5L11.8 17L13.5 19'),
    path('M5 10.5L7.7 9L10 10.5'),
  ],
  'park-bench': () => [
    path('M3 6L21 6'),
    path('M3 9.5L21 9.5'),
    path('M2.5 13.5L21.5 13.5'),
    path('M6 6L6 9.5'),
    path('M18 6L18 9.5'),
    path('M5 13.5L4 18'),
    path('M19 13.5L20 18'),
  ],
  'street-lamp': () => [
    path('M8 21L8 6'),
    path('M8 6C8 4 9.5 3 12 3S16 4.2 16 6'),
    path('M13 9.5C13 7.5 14.3 6 16 6S19 7.5 19 9.5Z'),
    path('M16 12L16 13.5'),
    path('M5 21L11 21'),
  ],
  fountain: () => [
    path('M2.5 15L21.5 15C21 18.8 17 21.5 12 21.5S3 18.8 2.5 15Z'),
    path('M7.5 9L16.5 9C16.5 10.8 14.5 12 12 12S7.5 10.8 7.5 9Z'),
    path('M12 12L12 15M12 9L12 5.5'),
    path('M12 5.5C12 2 5 1.5 4.5 12'),
    path('M12 5.5C12 2 19 1.5 19.5 12'),
  ],
  'picnic-table': () => [path('M3 7L21 7'), path('M2.5 12L21.5 12'), path('M8 7L4.5 17.5'), path('M16 7L19.5 17.5')],
}

export const poses: Record<string, PoseSpec> = {
  'train-station': P(7, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'gas-station': P(4, ['press'], press(2, [9, 8.25], 1)),
  'parking-sign': P(2, ['pop'], pop(1, [12.25, 12], 0.15)),
  'stop-sign': P(3, ['swing'], swing(ALL, [12, 21.5], 5)),
  'traffic-light': P(5, ['flicker'], flicker(1, [12, 6])),
  'roundabout-sign': P(5, ['swing'], swing([1, 2, 3, 4], [12, 12], 120)),
  'park-bench': P(7, ['press'], press(ALL, [12, 18], 1)),
  'street-lamp': P(5, ['flicker'], flicker(3, [16, 12.75])),
  fountain: P(5, ['flicker'], ...stagger([2, 3, 4], { x: 0, y: 1 })),
  'picnic-table': P(4, ['press'], press(ALL, [12, 17.5], 1)),
}
