// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  sobrasada: 'food',
  'manchego-wheel': 'food',
  falafel: 'food',
  'hummus-bowl': 'food',
  'pita-bread': 'food',
}

export const recipes: Record<string, Recipe> = {
  sobrasada: (p) => [
    poly(
      [
        [1.83, 15.39],
        [16.58, 5.06],
        [21.17, 11.61],
        [6.42, 21.94],
      ],
      [4, 4, 4, 4],
      p,
    ),
    path('M8.6 10.65L12.82 17.46'),
    path('M12.12 8.18L16 13.5'),
    path('M19 7.5C20 6.5 21 6.5 21 5S19 3 18.5 4.5S19 6.5 19 7.5Z'),
  ],
  'manchego-wheel': (p) => [
    path('M2.5 10L15 4.5C19 5.5 21.5 7.5 21.5 10Z'),
    path('M2.5 10L2.5 19L21.5 19L21.5 10'),
    path('M14.5 19L16.25 14.5L18 19L19.75 14.5L21.5 19'),
    round(7.5, 14.5, 1, p),
    dot(11, 16),
  ],
  falafel: (p) => [
    round(7, 16, 4.5, p),
    round(17, 16, 4.5, p),
    round(12, 7.5, 4.5, p),
    dot(11, 6.5),
    dot(13.5, 9),
    dot(6, 15),
    dot(17.5, 17),
  ],
  'hummus-bowl': (p) => [
    path('M2.5 13L21.5 13C21 18 17.5 21.5 12 21.5S3 18 2.5 13Z'),
    path('M4 13C4.5 9 8 6.5 12 6.5S19.5 9 20 13'),
    path('M9 10.5C9.5 9 15 9 15 10.5S11.5 11.7 11 10.7'),
    round(9, 5, 1, p),
    round(14, 4, 1, p),
  ],
  'pita-bread': (p) => [
    path('M2.5 10.5C6.5 14 17.5 14 21.5 10.5C21 16.5 17 20.5 12 20.5S3 16.5 2.5 10.5Z'),
    path('M4.41 11.7C3.5 9 5.5 6.5 8 7.5C8.5 4 13 3 14 6C16.5 4.5 20 7 18.5 9.5C20 9.5 20 11 19.4 11.78'),
    round(11, 9.5, 1.5, p),
    dot(8, 16),
    dot(12.5, 17.5),
    dot(16, 15.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  sobrasada: P(4, ['swing'], swing(ALL, [21, 3.59], 8)),
  'manchego-wheel': P(5, ['bounce'], lift(ALL, [12, 19], 1)),
  falafel: P(7, ['bounce'], lift([2, 3, 4], [12, 7.5], 1)),
  'hummus-bowl': P(5, ['pop'], pop([3, 4], [11.5, 4.5], 0.2)),
  'pita-bread': P(6, ['bounce'], lift([1, 2], [11.98, 11.78], 1)),
}
