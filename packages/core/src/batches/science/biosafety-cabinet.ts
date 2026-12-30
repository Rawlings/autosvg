// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'biosafety-cabinet': 'science',
  'glove-box': 'science',
  refractometer: 'science',
  'melting-point-apparatus': 'science',
  'tissue-block': 'science',
  'protein-fold': 'science',
  'mushroom-spore-print': 'science',
  'ant-farm': 'science',
  volvox: 'science',
  'sea-urchin': 'science',
  anemone: 'science',
  'sponge-organism': 'science',
  earthworm: 'science',
}

export const recipes: Record<string, Recipe> = {
  'biosafety-cabinet': (p) => [
    rect(4, 3, 16, 13, R(2, p, 6.5)),
    path('M4 7L20 7'),
    path('M6 16L6 21'),
    path('M18 16L18 21'),
    path('M11 10L11 11.5L9 14L15 14L13 11.5L13 10'),
    path('M11 10L13 10'),
  ],
  'glove-box': (p) => [
    poly(
      [
        [6, 4],
        [18, 4],
        [20.5, 11],
        [3.5, 11],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(3, 11, 18, 9, R(2, p, 4.5)),
    round(8.5, 15.5, 2.5, p),
    round(15.5, 15.5, 2.5, p),
  ],
  refractometer: (p) => [
    path('M4 17l2 3 11-9-3-4z'),
    path('M14 7L17 3.5L21 8L17 11'),
    pline(
      [
        [4, 17],
        [3, 21],
        [6, 20],
      ],
      [0, 1, 0],
      p,
    ),
    path('M8.5 12.5L12 16.5'),
  ],
  'melting-point-apparatus': (p) => [
    rect(4, 10, 16, 11, R(2.5, p, 5.5)),
    round(9, 15.5, 2.5, p),
    path('M14 14L17 14'),
    path('M14 17L17 17'),
    path('M9 3L9 10'),
    path('M12 3L12 10'),
    path('M15 3L15 10'),
  ],
  'tissue-block': (p) => [
    rect(4.5, 3, 15, 18, R(2.5, p, 7.5)),
    path('M4.5 16.5L19.5 16.5'),
    path('M9 8C10.5 6 13 7 14 8S16 11 14 12S12 13.5 10 12.5S7.5 10 9 8Z'),
  ],
  'protein-fold': () => [
    path('M5 6.5C6 2.5 11 2.5 11 6.5S8 11.5 8 8.5S14 3.5 14 7.5S11 12.5 11 9.5S17 4.5 18 8.5S19 15.5 15.21 16.55'),
    path('M10 18L15.5 14.5L15 16.5L19.5 17.5L18.5 19.5L15 19L15.5 21Z'),
  ],
  'mushroom-spore-print': () => [
    path('M4.5 9C4.5 1 19.5 1 19.5 9Z'),
    path('M10 9L10 11.5L14 11.5L14 9'),
    path('M3.5 17.5C3.5 12 20.5 12 20.5 17.5S3.5 23 3.5 17.5Z'),
    path('M7 17.5L10 17.5M14 17.5L17 17.5M9 15.5L10.5 16.5M13.5 18.5L15 19.5M15 15.5L13.5 16.5M10.5 18.5L9 19.5'),
  ],
  'ant-farm': (p) => [
    rect(3, 4, 18, 15, R(2, p, 7.5)),
    path('M3 8L21 8'),
    path('M8 8C8 11 12 10 12 13S8 14 8 16.5'),
    path('M12 13C14 13 14 11.5 15.44 10.94'),
    round(16.5, 12, 1.5, p),
    path('M6 19L6 21'),
    path('M18 19L18 21'),
  ],
  volvox: (p) => [round(12, 12, 9, p), round(9, 10, 2.5, p), round(15.5, 11.5, 2, p), round(11, 16, 2, p), dot(14, 7)],
  'sea-urchin': () => [
    path('M7 16c0-7 10-7 10 0 0 2-10 2-10 0z'),
    path(
      'M7 16L3 17M8.04 12.64L3.5 10.5M9.82 11.22L7 5.5M12 10.75L12 4M14.18 11.22L17 5.5M15.96 12.64L20.5 10.5M17 16L21 17',
    ),
    path('M8.04 16.96L6.5 20M12 17.5L12 21M15.96 16.96L17.5 20'),
  ],
  anemone: () => [
    path('M7.5 21C8.5 18 8.5 15 7.5 13L16.5 13C15.5 15 15.5 18 16.5 21Z'),
    path('M7.5 13C6 10 3 11 3.5 7.5'),
    path('M10 13C10 9 7 8 8.5 4'),
    path('M14 13C14 9 17 8 15.5 4'),
    path('M16.5 13C18 10 21 11 20.5 7.5'),
    path('M12 13L12 6'),
  ],
  'sponge-organism': () => [
    path(
      'M3.5 20L3.5 10C3.5 8 8 8 8 10L8 13C8 15.5 11 15.5 11 13L11 5C11 3 16 3 16 5L16 12C16 13.5 16.5 13.5 16.5 12C16.5 10 20.5 10 20.5 12L20.5 20Z',
    ),
    path('M3.5 10C3.5 12 8 12 8 10'),
    path('M11 5c0 2 5 2 5 0'),
    path('M16.5 12C16.5 13.5 20.5 13.5 20.5 12'),
  ],
  earthworm: () => [
    path('M3 17c0-8 7-12 11-6 2 3 3 2 3-4 0-3 4-3 4 0 0 9-7 13-11 7-2-3-3-2-3 3 0 3-4 3-4 0z'),
    path('M11 8.5L8.68 12.49'),
    path('M14.34 11.49L13 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'biosafety-cabinet': P(6, ['press'], press([4, 5], [12, 14], 1)),
  'glove-box': P(4, ['press'], pop([2, 3], [12, 15.5], 0.12)),
  refractometer: P(4, ['lift'], lift(ALL, [12.21, 11.99], 1)),
  'melting-point-apparatus': P(7, ['press'], press([4, 5, 6], [12, 3], 1)),
  'tissue-block': P(3, ['pop'], pop(2, [11.64, 9.95], 0.12)),
  'protein-fold': P(2, ['swing'], swing(ALL, [12.25, 12.25], 8)),
  'mushroom-spore-print': P(4, ['press'], lift([0, 1], [12, 7.25], 0.8)),
  'ant-farm': P(7, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  volvox: P(5, ['swing'], swing(ALL, [12, 12], 12)),
  'sea-urchin': P(3, ['pop'], pop(ALL, [12, 12.5], 0.1)),
  anemone: P(6, ['swing'], swing([1, 2, 3, 4, 5], [12, 13], 7)),
  'sponge-organism': P(4, ['pop'], pop(ALL, [12, 20], 0.08)),
  earthworm: P(3, ['boil'], swing(ALL, [12, 12], 6)),
}
