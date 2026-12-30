// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'card-catalog': 'design',
  'parchment-roll': 'design',
  'ancient-tablet': 'design',
  'suit-of-armor': 'design',
  'mummy-sarcophagus': 'design',
  'meteorite-specimen': 'design',
}

export const recipes: Record<string, Recipe> = {
  'card-catalog': (p) => [
    rect(3, 3, 18, 15.5, R(1.5, p, 7.75)),
    path('M3 10.75L21 10.75M9 3L9 18.5M15 3L15 18.5'),
    path('M5 7L7 7M11 7L13 7M17 7L19 7M5 14.5L7 14.5M11 14.5L13 14.5M17 14.5L19 14.5'),
    path('M5 18.5L5 21.5'),
    path('M19 18.5L19 21.5'),
  ],
  'parchment-roll': () => [
    path('M5.5 8.5L18.5 8.5C21.8 8.5 21.8 16.5 18.5 16.5L5.5 16.5'),
    path('M5.5 8.5C2.2 8.5 2.2 16.5 5.5 16.5S8.8 8.5 5.5 8.5Z'),
    path('M12 8.5L12 16.5'),
    path('M12 8.5C6 7.5 7 0.5 12 4.5C12 4.5 12 8.5 12 8.5ZM12 8.5C18 7.5 17 0.5 12 4.5'),
    path('M12 16.5L10 20.5'),
    path('M12 16.5L14 20.5'),
  ],
  'ancient-tablet': (p) => [
    poly(
      [
        [6, 2.5],
        [18, 2.5],
        [19.5, 11],
        [18, 13],
        [19.5, 15],
        [19, 21.5],
        [5, 21.5],
        [4.5, 7],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8 6.5L9.5 8.5L11 6.5M13.5 7L16 7M8 12L11 12M13.5 11L15 13L16.5 11M8 17L9.5 15L11 17M13.5 17L16 17'),
  ],
  'suit-of-armor': () => [
    path('M8.5 10L8.5 8C8.5 3 15.5 3 15.5 8L15.5 10Z'),
    path('M8.5 7.5L15.5 7.5M12 7.5L12 10'),
    path('M12 4.2C13 2 16 2 17.5 3.7'),
    path('M7.5 12L16.5 12L16.5 16.5C16.5 19 14.5 20.7 12 21.5C9.5 20.7 7.5 19 7.5 16.5Z'),
    path('M7.5 12C4.5 11.5 2.5 13.5 2.5 17L7.5 17'),
    path('M16.5 12C19.5 11.5 21.5 13.5 21.5 17L16.5 17'),
  ],
  'mummy-sarcophagus': (p) => [
    path('M12 2.5C16 2.5 19 5 18 9.5L16 21.5L8 21.5L6 9.5C5 5 8 2.5 12 2.5Z'),
    round(12, 7.5, 2.5, p),
    path('M8 12.5L15.5 16.5'),
    path('M16 12.5L8.5 16.5'),
  ],
  'meteorite-specimen': (p) => [
    poly(
      [
        [7, 4],
        [13, 2.5],
        [18.5, 5.5],
        [19.5, 10.5],
        [15.5, 14],
        [8, 13.5],
        [4.5, 9.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(9.5, 7.5, 1.5, p),
    dot(14.5, 9.5),
    path('M12 13.77L12 17.5'),
    poly(
      [
        [7.5, 17.5],
        [16.5, 17.5],
        [18.5, 21.5],
        [5.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'card-catalog': P(
    5,
    ['pull'],
    on(2, [12, 10.75], wave(1, { n: 2, y: 0.9 })),
    on([0, 1], [12, 18.5], pulse(1, { t: 0.2, w: 0.8, y: -0.6 })),
  ),
  'parchment-roll': P(6, ['tie'], swing([4, 5], [12, 16.5], 8)),
  'ancient-tablet': P(2, ['reveal'], press(ALL, [11.99, 21.5], 0.8)),
  'suit-of-armor': P(6, ['clank'], rattle([0, 1, 2], [13, 6.24], 0.8), lift([3, 4, 5], [12, 21.5], 0.8)),
  'mummy-sarcophagus': P(4, ['stir'], rattle(ALL, [12, 21.5], 0.8)),
  'meteorite-specimen': P(5, ['show'], lift([0, 1, 2], [12.06, 8.28], 1)),
}
