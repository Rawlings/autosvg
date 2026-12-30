// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'round-mirror': 'home',
  'arched-mirror': 'home',
  'full-length-mirror': 'home',
  'pendant-light': 'home',
  'fairy-light-jar': 'home',
  'neon-sign': 'home',
  'lava-lamp': 'home',
  candelabra: 'home',
  'tea-light': 'home',
  'pillar-candle': 'home',
}

export const recipes: Record<string, Recipe> = {
  'round-mirror': (p) => [
    round(12, 13.5, 8, p),
    path('M7.5 7L12 2.5L16.5 7'),
    path('M8 13L11.5 9.5'),
    path('M11 16L13 14'),
  ],
  'arched-mirror': () => [path('M5 21L5 10C5 0.5 19 0.5 19 10L19 21Z'), path('M9 12L12 9'), path('M11.5 15L13 13.5')],
  'full-length-mirror': (p) => [
    rect(7, 2.5, 10, 16.5, R(5, p, 5)),
    path('M9.76 18.47L8 21.5'),
    path('M14.24 18.47L16 21.5'),
    path('M10 10L13 7'),
    path('M11 13.5L12.5 12'),
  ],
  'pendant-light': () => [
    path('M12 2.5L12 9'),
    path('M4 16.5C4 12 7.5 9 12 9S20 12 20 16.5Z'),
    path('M9.5 16.5C9.5 19.8 14.5 19.8 14.5 16.5'),
    path('M5 19.5L3.5 21'),
    path('M19 19.5L20.5 21'),
  ],
  'fairy-light-jar': (p) => [
    rect(7.5, 3, 9, 3.5, R(1, p, 1.75)),
    path(
      'M8.5 6.5C8.5 8 5.5 8.5 5.5 11L5.5 18.5A2.5 2.5 0 0 0 8 21L16 21A2.5 2.5 0 0 0 18.5 18.5L18.5 11C18.5 8.5 15.5 8 15.5 6.5',
    ),
    path('M9 6.5C9 10.5 16 9.5 15 13.5S9 14.5 8.65 17.15'),
    round(15, 13.5, 0.5, p),
    round(9, 17.5, 0.5, p),
    round(10.5, 10, 0.5, p),
  ],
  'neon-sign': (p) => [
    rect(4.5, 7.5, 15, 10, R(2.5, p, 5)),
    path('M12 15.5L9.4 13.2C7.6 11.3 10.4 9.1 12 11.4C13.6 9.1 16.4 11.3 14.6 13.2Z'),
    path('M9 4.5L8 3M15 4.5L16 3M9 20L8 21.5M15 20L16 21.5M2.5 10.5L2.5 14.5M21.5 10.5L21.5 14.5'),
  ],
  'lava-lamp': (p) => [
    path('M9.5 6L14.5 6L17 16L7 16Z'),
    path('M10 6l.5-3h3l.5 3'),
    poly(
      [
        [7, 16],
        [17, 16],
        [18.5, 21],
        [5.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(11.5, 9, 1, p),
    round(12.5, 12.5, 1.5, p),
  ],
  candelabra: () => [
    path('M5 9v1c0 4 3 5 7 5s7-1 7-5V9'),
    path('M12 9L12 21'),
    path('M7.5 21L16.5 21'),
    path('M5 3C6.8 5 6.8 7 5 7S3.2 5 5 3ZM12 3C13.8 5 13.8 7 12 7S10.2 5 12 3ZM19 3C20.8 5 20.8 7 19 7S17.2 5 19 3Z'),
    path('M5 7L5 9'),
    path('M19 7L19 9'),
  ],
  'tea-light': () => [
    path('M3.5 14C3.5 12.3 7.3 11 12 11S20.5 12.3 20.5 14S16.7 17 12 17S3.5 15.7 3.5 14Z'),
    path('M3.5 14L3.5 17.5C3.5 19.2 7.3 20.5 12 20.5S20.5 19.2 20.5 17.5L20.5 14'),
    path('M12 11L12 13.5'),
    path('M12 3C14 5.5 14.5 6.5 14.5 8S13.5 10.5 12 10.5S9.5 9.5 9.5 8S10 5.5 12 3Z'),
  ],
  'pillar-candle': () => [
    path('M6.5 12C6.5 11 9 10.5 12 10.5S17.5 11 17.5 12L17.5 21L6.5 21Z'),
    path('M6.5 12C8 13 10.5 13 10.5 14.5L10.5 16C10.5 17.8 13 17.8 13 16L13 14.5C13 13 16 13.2 17.5 12'),
    path('M12 2.5C13.7 4.5 14.2 5.5 14.2 6.7S13.2 8.8 12 8.8S9.8 7.9 9.8 6.7S10.3 4.5 12 2.5Z'),
    path('M12 8.8L12 10.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'round-mirror': P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
  'arched-mirror': P(3, ['glint'], pop([1, 2], [11, 12], 0.2)),
  'full-length-mirror': P(5, ['tilt'], swing(ALL, [12, 11], 5)),
  'pendant-light': P(5, ['swing'], swing(ALL, [12, 2.5], 7)),
  'fairy-light-jar': P(6, ['twinkle'], pop([3, 4, 5], [12, 13.75], 0.3)),
  'neon-sign': P(3, ['flicker'], flicker(1, [12, 12.96])),
  'lava-lamp': P(5, ['float'], lift(3, [11.5, 9], 1), lift(4, [12.5, 12.5], -1)),
  candelabra: P(6, ['flicker'], flicker(3, [12, 7])),
  'tea-light': P(4, ['flicker'], flicker(3, [12, 10.5])),
  'pillar-candle': P(4, ['flicker'], flicker([2, 3], [12, 10.5])),
}
