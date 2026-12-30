// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sitting-figure': 'people',
  'standing-figure': 'people',
  'pregnant-figure': 'people',
  'child-figure': 'people',
  'baby-figure': 'people',
  'family-group': 'people',
  'couple-figures': 'people',
  'crowd-group': 'people',
  'speaker-at-lectern': 'people',
}

export const recipes: Record<string, Recipe> = {
  'sitting-figure': (p) => [
    round(11, 5, 2.5, p),
    pline(
      [
        [10.5, 9],
        [11, 14.5],
        [17, 14.5],
        [18.5, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [10.7, 11],
        [13.5, 12.5],
        [16.5, 12],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5.5 9L6.5 18L15 18'),
    path('M6.5 18L6.5 21.5'),
  ],
  'standing-figure': (p) => [
    round(12, 5, 2.5, p),
    path('M7.5 15L7.5 11C7.5 9 9.5 8.5 12 8.5S16.5 9 16.5 11L16.5 15'),
    path('M9.5 12L9.5 21.5L12 21.5L12 16L12 21.5L14.5 21.5L14.5 12'),
  ],
  'pregnant-figure': (p) => [
    round(10.5, 5, 2.5, p),
    path(
      'M9.5 9C7.5 10 7 12.5 7.5 16L9 21.5M9.5 9C12 8.2 13 10 13.5 11.5C16.5 12.5 17.5 15.5 16 17.5C15 18.8 13.5 19 12.5 18.7L12.5 21.5',
    ),
    path('M10.5 11.5L11.5 15L14.5 15.5'),
  ],
  'child-figure': (p) => [
    round(8.5, 8, 3, p),
    path('M8.5 11L8.5 16.5M5 21.5L8.5 16.5L12 21.5'),
    pline(
      [
        [4.5, 15.5],
        [8.5, 13],
        [14, 13.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(17, 5.5, 3, p),
    path('M17 8.5C18 10.5 16.5 11.5 14 13.5'),
  ],
  'baby-figure': (p) => [
    round(12, 13.5, 8, p),
    dot(9, 12.5),
    dot(15, 12.5),
    path('M9.5 16C11 17.5 13 17.5 14.5 16'),
    path('M12 5.5C11 4 13.5 2 14.8 3.5C15.5 4.4 14.5 5.7 13.39 5.62'),
  ],
  'family-group': (p) => [
    round(6.5, 6, 3, p),
    round(17.5, 6, 3, p),
    path('M2.5 19C2.5 14.5 4 12 6.5 12C7.8 12 8.7 12.5 9.3 13.3'),
    path('M21.5 19C21.5 14.5 20 12 17.5 12C16.2 12 15.3 12.5 14.7 13.3'),
    round(12, 15, 2, p),
    path('M8.5 21.5C8.5 19.5 10 19.2 12 19.2S15.5 19.5 15.5 21.5'),
  ],
  'couple-figures': (p) => [
    round(6.5, 12, 2.5, p),
    round(17.5, 12, 2.5, p),
    path('M2.5 21.5C2.5 18 4 16.5 6.5 16.5S10.5 18 10.5 21.5'),
    path('M13.5 21.5C13.5 18 15 16.5 17.5 16.5S21.5 18 21.5 21.5'),
    path('M12 8.5C8 6 8.5 3 10.5 3C11.5 3 12 4 12 4S12.5 3 13.5 3C15.5 3 16 6 12 8.5Z'),
  ],
  'crowd-group': (p) => [
    round(5.5, 8, 2, p),
    round(12, 5, 2, p),
    round(18.5, 8, 2, p),
    round(8, 14, 2.5, p),
    round(16, 14, 2.5, p),
    path('M3.5 21.5C3.5 19 5.5 18 8 18S12 19.5 12 21.5C12 19.5 13.5 18 16 18S20.5 19 20.5 21.5'),
  ],
  'speaker-at-lectern': (p) => [
    round(11.5, 5, 2.5, p),
    path('M7 13C7 10.5 9 9.5 11.5 9.5S16 10.5 16 13'),
    path('M4 13L19 13'),
    poly(
      [
        [6, 13],
        [17, 13],
        [15.5, 21.5],
        [7.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M19 13L20.5 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sitting-figure': P(5, ['settle'], press([0, 1, 2], [13.5, 21.5], 0.8)),
  'standing-figure': P(3, ['nod'], lift(0, [12, 5], 1)),
  'pregnant-figure': P(3, ['sway'], swing(ALL, [12, 21.5], 4)),
  'child-figure': P(5, ['bob'], lift([3, 4], [17, 8], -1)),
  'baby-figure': P(5, ['giggle'], swing(ALL, [12, 12.23], 7)),
  'family-group': P(6, ['gather'], pop([4, 5], [12, 21.5], 0.12)),
  'couple-figures': P(5, ['beat'], pop(4, [12, 5.75], 0.2)),
  'crowd-group': P(6, ['bustle'], lift([0, 2, 4], [12, 11.25], 1), lift([1, 3], [9.75, 9.75], -1)),
  'speaker-at-lectern': P(5, ['speak'], lift([0, 1], [11.5, 13], 1)),
}
