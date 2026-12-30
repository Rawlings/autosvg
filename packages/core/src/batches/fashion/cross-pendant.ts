// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cross-pendant': 'fashion',
  'charm-bracelet': 'fashion',
  bangle: 'fashion',
  'cuff-bracelet': 'fashion',
  'tennis-bracelet': 'fashion',
  anklet: 'fashion',
  'toe-ring': 'fashion',
  'signet-ring': 'fashion',
  'solitaire-ring': 'fashion',
  'cluster-ring': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'cross-pendant': (p) => [
    path('M4.5 2.5C5.5 7 8.5 9 12 9.5C15.5 9 18.5 7 19.5 2.5'),
    poly(
      [
        [10.5, 9.5],
        [13.5, 9.5],
        [13.5, 13],
        [17, 13],
        [17, 16],
        [13.5, 16],
        [13.5, 21.5],
        [10.5, 21.5],
        [10.5, 16],
        [7, 16],
        [7, 13],
        [10.5, 13],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'charm-bracelet': (p) => [
    path('M3 8.5C3 5.5 7 3 12 3S21 5.5 21 8.5S17 14 12 14S3 11.5 3 8.5Z'),
    path('M7 13.09L7 16'),
    round(7, 18, 2, p),
    path('M12 14L12 16.71'),
    poly(
      [
        [12, 16.5],
        [14.5, 19],
        [12, 21.5],
        [9.5, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17 13.09L17 16'),
    round(17, 18, 2, p),
  ],
  bangle: () => [
    path('M12 5C17.5 5 21.5 8.3 21.5 12.5S17.5 19.5 12 19.5S2.5 16.7 2.5 12.5S6.5 5 12 5Z'),
    path('M12 7.5C15.8 7.5 18.5 9.3 18.5 11.5S15.8 15 12 15S5.5 13.7 5.5 11.5S8.2 7.5 12 7.5Z'),
  ],
  'cuff-bracelet': () => [
    path(
      'M14.5 3.5C18.7 4.7 21.5 8.3 21.5 12.5C21.5 17.5 17.2 21.5 12 21.5S2.5 17.5 2.5 12.5C2.5 8.3 5.3 4.7 9.5 3.5L10.5 7.2C8.2 8 6.5 10 6.5 12.5C6.5 15.5 9 17.5 12 17.5S17.5 15.5 17.5 12.5C17.5 10 15.8 8 13.5 7.2Z',
    ),
    dot(12, 19.5),
    dot(5, 15),
    dot(19, 15),
  ],
  'tennis-bracelet': () => [
    path(
      'M19.20 10.00L21.20 12.00L19.20 14.00L17.20 12.00ZM17.09 15.09L19.09 17.09L17.09 19.09L15.09 17.09ZM12.00 17.20L14.00 19.20L12.00 21.20L10.00 19.20ZM6.91 15.09L8.91 17.09L6.91 19.09L4.91 17.09ZM4.80 10.00L6.80 12.00L4.80 14.00L2.80 12.00ZM6.91 4.91L8.91 6.91L6.91 8.91L4.91 6.91ZM12.00 2.80L14.00 4.80L12.00 6.80L10.00 4.80ZM17.09 4.91L19.09 6.91L17.09 8.91L15.09 6.91Z',
    ),
  ],
  anklet: (p) => [
    path(
      'M6 3C7 8.5 7 11.5 5.5 15.5C4 19.5 6 21.5 9 21.5L16.5 21.5C19.5 21.5 19.5 18.3 16.5 17.8C13.5 17 12 15.5 11.5 13C11 10.5 11.5 6.5 12.5 3',
    ),
    path('M6.55 11.5C8.3 13.5 10 13.5 11.32 11.5'),
    round(9.5, 16, 1, p),
  ],
  'toe-ring': (p) => [
    path(
      'M4.5 2.5C5.5 8 5.5 12 4 15C2.5 19 4.5 21 7.5 21L18 21C21.5 21 21.5 16.8 18 16.3C15 15.8 12.5 14.5 11.5 12C10.5 9.5 10.7 6 11.5 2.5',
    ),
    rect(14.5, 14.5, 3, 7, R(1.5, p, 1.5)),
  ],
  'signet-ring': (p) => [
    path('M8 3H16L18.5 8C20.2 9.5 21 11.5 21 13.5C21 18 17 21.5 12 21.5S3 18 3 13.5C3 11.5 3.8 9.5 5.5 8Z'),
    round(12, 14.5, 4.5, p),
    path('M5.5 8L18.5 8'),
    dot(12, 5.5),
  ],
  'solitaire-ring': (p) => [
    round(12, 15, 6.5, p),
    poly(
      [
        [8, 5],
        [9.5, 3],
        [14.5, 3],
        [16, 5],
        [12, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8.18 5L15.82 5'),
  ],
  'cluster-ring': (p) => [
    round(12, 16, 5.5, p),
    path(
      'M12 2.5Q14.5 2 15 4.5Q17.8 4.6 16.8 7Q18.3 9 15.8 9.6Q14.8 12 12 10.5Q9.2 12 8.2 9.6Q5.7 9 7.2 7Q6.2 4.6 9 4.5Q9.5 2 12 2.5Z',
    ),
    round(12, 6.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cross-pendant': P(2, ['swing'], swing(1, [12, 9.5], 10)),
  'charm-bracelet': P(7, ['swing'], swing([1, 2], [7, 13.2], 10)),
  bangle: P(2, ['swing'], swing(ALL, [12, 12.25], 10)),
  'cuff-bracelet': P(4, ['swing'], swing(ALL, [12, 12.5], 10)),
  'tennis-bracelet': P(1, ['swing'], swing(ALL, [12, 12], 45)),
  anklet: P(3, ['swing'], swing(2, [9.3, 13], 20)),
  'toe-ring': P(2, ['pop'], pop(1, [16, 18], 0.15)),
  'signet-ring': P(4, ['swing'], swing(ALL, [12, 12.25], 8)),
  'solitaire-ring': P(3, ['pop'], pop([1, 2], [12, 8.5], 0.15)),
  'cluster-ring': P(3, ['pop'], pop([1, 2], [12, 10.5], 0.12)),
}
