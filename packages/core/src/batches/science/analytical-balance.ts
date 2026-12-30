// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'analytical-balance': 'science',
  'ph-meter': 'science',
  spectrophotometer: 'science',
  cuvette: 'science',
  'pcr-machine': 'science',
  'gel-electrophoresis': 'science',
  'dna-sequencer': 'science',
  'flow-cytometer': 'science',
  microtome: 'science',
  'tissue-cassette': 'science',
}

export const recipes: Record<string, Recipe> = {
  'analytical-balance': (p) => [
    rect(5.5, 2.5, 13, 12, R(1.5, p, 6)),
    path('M8.5 11L15.5 11'),
    path('M12 11L12 14.5'),
    rect(3, 14.5, 18, 7, R(2, p, 3.5)),
    path('M9.5 18L14.5 18'),
  ],
  'ph-meter': (p) => [
    rect(2.5, 4, 11, 16.5, R(2.5, p, 5.5)),
    rect(5, 6.5, 6, 5, R(1, p, 2.5)),
    dot(6, 15.5),
    dot(10, 15.5),
    rect(17.5, 7, 3.5, 12.5, R(1.75, p, 1.75)),
    path('M19.25 7L19.25 6C19.25 2 11.25 2 11.25 4'),
  ],
  spectrophotometer: (p) => [
    rect(2.5, 8.5, 19, 11.5, R(2.5, p, 5.75)),
    rect(5, 11.5, 8, 5.5, R(1, p, 2.75)),
    path('M16 12.5L18.5 12.5'),
    path('M16 16L18.5 16'),
    poly(
      [
        [13, 8.5],
        [14, 4.5],
        [20, 4.5],
        [21, 8.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6.5 15.5L8 13L9.5 15L11.5 14'),
  ],
  cuvette: () => [
    path('M7 3L7 19.5A1.5 1.5 0 0 0 8.5 21L15.5 21A1.5 1.5 0 0 0 17 19.5L17 3'),
    path('M5.5 3L18.5 3'),
    path('M7 10L17 10'),
    path('M2.5 15.5L21.5 15.5'),
  ],
  'pcr-machine': (p) => [
    rect(3, 14.5, 18, 7, R(2, p, 3.5)),
    poly(
      [
        [4.5, 3],
        [17, 6],
        [16, 10.5],
        [3.5, 7.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.5 7.75L4.5 14.5'),
    round(9, 18, 1, p),
    round(13, 18, 1, p),
    path('M16.5 18L18 18'),
    path('M9 14.5L9 13M12.5 14.5L12.5 13M16 14.5L16 13'),
  ],
  'gel-electrophoresis': (p) => [
    rect(3.5, 2.5, 17, 19, R(2.5, p, 8.5)),
    path('M6.5 6L9 6'),
    path('M11 6L13.5 6'),
    path('M15.5 6L18 6'),
    path('M6.5 11L9 11'),
    path('M11 14L13.5 14'),
    path('M15.5 10L18 10'),
    path('M6.5 17L9 17'),
    path('M15.5 16L18 16'),
  ],
  'dna-sequencer': (p) => [
    rect(2.5, 3, 19, 18, R(2.5, p, 9)),
    path('M2.5 16.5L21.5 16.5'),
    path('M5.5 6.5C11.5 6.5 12.5 13 18.5 13M5.5 13C11.5 13 12.5 6.5 18.5 6.5M7 7L7 12.84M17 7L17 12.84'),
    path('M6.5 19L10 19'),
    dot(17.5, 19),
  ],
  'flow-cytometer': (p) => [
    poly(
      [
        [7, 2.5],
        [17, 2.5],
        [13.5, 8.5],
        [10.5, 8.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(12, 12),
    dot(12, 16),
    dot(12, 20),
    path('M2.5 14L10 14'),
    round(18.5, 14, 2.5, p),
  ],
  microtome: (p) => [
    rect(2.5, 18, 19, 3.5, R(1.5, p, 1.75)),
    round(15.5, 11.5, 5, p),
    dot(15.5, 11.5),
    pline(
      [
        [15.5, 6.5],
        [15.5, 3],
        [18.5, 3],
      ],
      [0, 1, 0],
      p,
    ),
    rect(3, 7, 4.5, 5, R(1, p, 2.25)),
    path('M7.5 9.5L10.86 9.5'),
    poly(
      [
        [2.5, 14.5],
        [8.5, 14.5],
        [7, 18],
        [2.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'tissue-cassette': (p) => [
    poly(
      [
        [6, 3],
        [18, 3],
        [20, 9.5],
        [20, 21],
        [4, 21],
        [4, 9.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4 9.5L20 9.5'),
    path('M8 13L8 17.5'),
    path('M12 13L12 17.5'),
    path('M16 13L16 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'analytical-balance': P(5, ['press'], press(1, [12, 11], 1)),
  'ph-meter': P(6, ['press'], press(4, [19.25, 7], 0.9)),
  spectrophotometer: P(6, ['lift'], lift(4, [17, 8.5], 1)),
  cuvette: P(4, ['flicker'], flicker(3, [12, 15.5])),
  'pcr-machine': P(7, ['swing'], swing([1, 2], [4.5, 14.5], 8)),
  'gel-electrophoresis': P(9, ['flow'], ...stagger([4, 5, 6], { x: 0, y: 1.2 })),
  'dna-sequencer': P(5, ['flicker'], flicker(2, [12, 9.75])),
  'flow-cytometer': P(6, ['flow'], ...stagger([1, 2, 3], { x: 0, y: 1 })),
  microtome: P(7, ['swing'], swing([1, 2, 3], [15.5, 11.5], 20)),
  'tissue-cassette': P(5, ['press'], press(ALL, [12, 21], 0.8)),
}
