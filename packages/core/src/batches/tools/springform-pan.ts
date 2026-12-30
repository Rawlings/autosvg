// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'springform-pan': 'tools',
  'baking-sheet': 'tools',
  'cooling-rack': 'tools',
  'flour-sifter': 'tools',
  'measuring-spoons': 'tools',
  'pastry-wheel': 'tools',
  'cake-turntable': 'tools',
  'bakery-box': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'springform-pan': (p) => [
    path('M2.5 8C2.5 3 21.5 3 21.5 8C21.5 13 2.5 13 2.5 8Z'),
    path('M2.5 8L2.5 15C2.5 21 21.5 21 21.5 15L21.5 8'),
    rect(13.5, 9.5, 4, 7, R(1.5, p, 2)),
  ],
  'baking-sheet': (p) => [
    rect(2.5, 5.5, 19, 13, R(2.5, p, 6.5)),
    round(8, 10, 2, p),
    round(16, 10, 2, p),
    round(12, 14.5, 2, p),
  ],
  'cooling-rack': (p) => [
    poly(
      [
        [5.5, 7],
        [18.5, 7],
        [21.5, 15],
        [2.5, 15],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 7L8.5 15'),
    path('M14.5 7L15.5 15'),
    path('M5 15L5 18'),
    path('M19 15L19 18'),
  ],
  'flour-sifter': (p) => [
    poly(
      [
        [4, 3.5],
        [17, 3.5],
        [16, 15],
        [5, 15],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M16.8 6C21.5 6 21.5 12.5 16.3 12.5'),
    path('M4.7 11L16.3 11'),
    dot(7, 18.5),
    dot(10.5, 20.5),
    dot(14, 18.5),
  ],
  'measuring-spoons': (p) => [
    round(12, 5, 2.5, p),
    path('M12 7.5v6'),
    path('M12 13.5C16 13.5 16 21.5 12 21.5C8 21.5 8 13.5 12 13.5Z'),
    path('M10 6.5L7 10'),
    path('M7 10C9 12 5.8 16 3.8 14.3C1.8 12.6 5 8.3 7 10Z'),
    path('M14 6.5L17 10'),
    path('M17 10C18.5 8.5 21.5 11.5 20 13C18.5 14.5 15.5 11.5 17 10Z'),
  ],
  'pastry-wheel': (p) => [
    path(
      'M8 10.5Q10.2 10 11.5 12Q13.7 13.3 13.5 15.5Q14 17.7 11.5 19Q10.2 21.5 8 20.5Q5.8 21 4.5 19Q2 17.7 2.5 15.5Q2 13.3 4.5 12Q5.8 9.5 8 10.5Z',
    ),
    dot(8, 15.5),
    path('M8.35 15.15L13.5 10'),
    poly(
      [
        [12.58, 9.19],
        [18.94, 2.83],
        [21.42, 5.31],
        [15.06, 11.67],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'cake-turntable': (p) => [
    rect(3, 11.5, 18, 3, R(1.5, p, 1.5)),
    path('M10 14.5L14 14.5L15 19.5L9 19.5Z'),
    path('M6 19.5L18 19.5'),
    path('M6.5 7.5C9 4 15 4 17.5 7.5'),
    path('M17.8 4.5L17.5 7.5L14.5 7.3'),
  ],
  'bakery-box': (p) => [
    poly(
      [
        [3.5, 9.5],
        [7.5, 5.5],
        [16.5, 5.5],
        [20.5, 9.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(3.5, 9.5, 17, 11.5, R(2, p, 5.75)),
    path('M9.5 5.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5'),
    path('M9 15.5C8 11.5 16 11.5 15 15.5Z'),
    poly(
      [
        [9.5, 15.5],
        [14.5, 15.5],
        [13.8, 18],
        [10.2, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'springform-pan': P(3, ['press'], press(2, [15.5, 9.5], 0.9)),
  'baking-sheet': P(4, ['pop'], pop(1, [8, 10], 0.15), pop(2, [16, 10], 0.15), pop(3, [12, 14.5], 0.15)),
  'cooling-rack': P(5, ['lift'], lift(ALL, [12, 18], 0.9)),
  'flour-sifter': P(6, ['rattle'], rattle([0, 1, 2], [12.2, 9.25], 1)),
  'measuring-spoons': P(7, ['swing'], swing(ALL, [12, 5], 7)),
  'pastry-wheel': P(4, ['swing'], swing(ALL, [19, 5], 8)),
  'cake-turntable': P(5, ['swing'], swing([3, 4], [12, 8], 10)),
  'bakery-box': P(5, ['lift'], lift(ALL, [12, 21], 0.9)),
}
