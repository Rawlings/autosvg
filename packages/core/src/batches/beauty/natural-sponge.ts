// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'natural-sponge': 'beauty',
  'body-brush': 'beauty',
  'foot-file': 'beauty',
  'massage-roller': 'beauty',
  'massage-stone': 'beauty',
  'massage-oil': 'beauty',
  'scalp-massager': 'beauty',
  'back-scratcher': 'beauty',
  'foot-spa': 'beauty',
  'paraffin-bath': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'natural-sponge': (p) => [
    path(
      'M7.5 5C9.5 2.5 11.5 3.5 13 4.5C15 3.5 18 4 18 6.5C20.5 7 21.5 9.5 20 11.5C21.5 13.5 20.5 16 18.5 16.5C18.5 19 15.5 20.5 13.5 19.5C11.5 21 8.5 21 7.5 18.5C5 19 3 17 4 15C2 13.5 2.5 10.5 4.5 9.5C4 7.5 5.5 5 7.5 5Z',
    ),
    round(9.5, 9.5, 1.5, p),
    round(15, 9.5, 2, p),
    round(11, 15, 2, p),
    dot(15.5, 15.5),
  ],
  'body-brush': (p) => [
    path('M7 10C7 3 17 3 17 10'),
    rect(2.5, 10, 19, 4.5, R(2.25, p, 2.25)),
    path('M5.5 14.5L5.5 20M8.75 14.5L8.75 20M12 14.5L12 20M15.25 14.5L15.25 20M18.5 14.5L18.5 20'),
  ],
  'foot-file': (p) => [
    poly(
      [
        [15.89, 2.45],
        [21.55, 8.11],
        [12.35, 17.3],
        [6.7, 11.65],
      ],
      [4, 4, 4, 4],
      p,
    ),
    path('M14.83 7.05L16.95 9.17M13.06 8.82L15.18 10.94M11.29 10.59L13.41 12.71'),
    path('M8.71 13.3L4.93 16.95C3.51 18.36 5.64 20.49 7.05 19.07L10.7 15.29'),
  ],
  'massage-roller': (p) => [
    rect(6, 2.5, 12, 6.5, R(3.25, p, 3.25)),
    path(
      'M6 5.8L3.5 5.8L3.5 10.3C3.5 12.3 5.5 13.3 8.5 13.5L12 13.5M18 5.8L20.5 5.8L20.5 10.3C20.5 12.3 18.5 13.3 15.5 13.5L12 13.5',
    ),
    path('M10.5 13.5L11 20C11 22 13 22 13 20L13.5 13.5'),
  ],
  'massage-stone': () => [
    path('M3.5 18.5C3.5 16.5 7 15 12 15S20.5 16.5 20.5 18.5S17 21.5 12 21.5S3.5 20.5 3.5 18.5Z'),
    path('M5.5 12C5.5 10 8.5 8.8 12 8.8S18.5 10 18.5 12S15.5 15 12 15S5.5 14 5.5 12Z'),
    path('M8 6C8 4 9.8 2.8 12 2.8S16 4 16 6S14.2 8.8 12 8.8S8 8 8 6Z'),
  ],
  'massage-oil': (p) => [
    rect(8, 9, 10, 12, R(3, p, 5)),
    path('M11 9L11 6.5L15 6.5L15 9'),
    path('M13 6.5L13 3L8.5 3L6.5 5'),
    path('M13 12C14.5 13.8 15.5 15 15.5 16.2A2.5 2.5 0 0 1 10.5 16.2C10.5 15 11.5 13.8 13 12Z'),
  ],
  'scalp-massager': (p) => [
    rect(10.5, 2.5, 3, 8, R(1.5, p, 1.5)),
    path(
      'M12 10.5C6 11 4 14 4 19.5M12 10.5C9.5 12 8.5 16 8.15 20.65M12 10.5C14.5 12 15.5 16 15.15 20.65M12 10.5C18 11 20 14 20 19.5',
    ),
    dot(4, 20),
    dot(8.5, 21),
    dot(15.5, 21),
    dot(20, 20),
  ],
  'back-scratcher': () => [
    path(
      'M8.88 10.38C8.53 8.61 8.88 6.14 9.59 4.72C10.65 3.66 11.71 4.72 11.35 6.49L11 8.26L13.83 5.43C15.24 4.01 17.01 5.78 15.6 7.2C17.36 5.43 19.13 7.2 17.36 8.96C18.78 7.55 20.55 9.32 19.13 10.73C20.19 9.67 21.61 11.09 20.19 12.5L17.36 15.33C16.3 16.39 13.83 16.04 12.06 14.97Z',
    ),
    path('M15.6 7.2L13.12 9.67M17.36 8.96L14.89 11.44M18.78 11.09L16.3 13.56'),
    path('M10.1 12.14L3.93 18.16C2.87 19.22 4.28 20.63 5.34 19.57L11.22 13.76'),
  ],
  'foot-spa': (p) => [
    path('M2.5 13.5L21.5 13.5L20 19.5C19.7 20.8 18.7 21.5 17.5 21.5L6.5 21.5C5.3 21.5 4.3 20.8 4 19.5Z'),
    path('M11 2.5L11 9.5C9.5 11 7 11.5 6 13.5M16 2.5L16 13.5'),
    round(19, 8.5, 1.5, p),
    dot(5, 6),
    dot(6.5, 9.5),
  ],
  'paraffin-bath': () => [
    path('M2.5 13L2.5 19C2.5 20.5 3.5 21.5 5 21.5L19 21.5C20.5 21.5 21.5 20.5 21.5 19L21.5 13'),
    path('M9.5 2.5L9.5 8L7 10.5C6.5 12 8 12.5 9 11.5L9.5 11L9.5 15C9.5 17.7 15.5 17.7 15.5 15L15.5 2.5'),
    path('M2.5 13L7 13'),
    path('M15.5 13L21.5 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'natural-sponge': P(5, ['press'], press(ALL, [11.72, 20.52], 0.8)),
  'body-brush': P(3, ['swing'], swing(ALL, [12, 12.38], 8)),
  'foot-file': P(3, ['rattle'], rattle(ALL, [12.18, 11.82], 1)),
  'massage-roller': P(3, ['swing'], swing(ALL, [12, 21.5], 8)),
  'massage-stone': P(3, ['rattle'], rattle(2, [12, 8.8], 0.8)),
  'massage-oil': P(4, ['press'], press(2, [9.75, 3], 1)),
  'scalp-massager': P(6, ['swing'], swing(ALL, [12, 2.5], 6)),
  'back-scratcher': P(3, ['rattle'], rattle(ALL, [12.17, 12.12], 1)),
  'foot-spa': P(5, ['lift'], lift([2, 3, 4], [12.5, 7.75], 1)),
  'paraffin-bath': P(4, ['lift'], lift(1, [11.2, 9.76], 1)),
}
