// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'double-sided-tape': 'office',
  'binding-machine': 'office',
  'comb-binding': 'office',
  'money-counter': 'office',
  'receipt-spike': 'office',
  'desk-organizer': 'office',
  'pencil-cup': 'office',
  'blotter-pad': 'office',
  'paper-weight': 'office',
  'globe-pencil-sharpener': 'office',
}

export const recipes: Record<string, Recipe> = {
  'double-sided-tape': (p) => [
    round(10.5, 12, 8, p),
    round(10.5, 12, 3.5, p),
    path('M10.5 20L21.5 20'),
    path('M16.5 20C19.5 20 21 18 21 15'),
  ],
  'binding-machine': (p) => [
    rect(2.5, 12.5, 19, 8.5, R(2, p, 4.25)),
    pline(
      [
        [6, 12.5],
        [6, 3],
        [15, 3],
        [15, 12.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M18 12.5L21 5.5'),
    path('M8.5 6h4M8.5 9h4'),
    path('M6.5 15.5L6.5 18M10 15.5L10 18M13.5 15.5L13.5 18M17 15.5L17 18'),
  ],
  'comb-binding': (p) => [
    rect(7.5, 3, 12.5, 18, R(2, p, 6.25)),
    path('M4.5 5L4.5 19M4.5 6.5L10 6.5M4.5 10L10 10M4.5 14L10 14M4.5 17.5L10 17.5'),
  ],
  'money-counter': (p) => [
    rect(3, 13, 18, 8, R(2, p, 4)),
    pline(
      [
        [4.5, 13],
        [4.5, 3],
        [19.5, 3],
        [19.5, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(12, 7.5, 2.5, p),
    dot(7, 7.5),
    dot(17, 7.5),
    path('M8 17L16 17'),
  ],
  'receipt-spike': (p) => [
    path('M12 2.5L12 6'),
    poly(
      [
        [6, 6],
        [18, 6],
        [18, 15],
        [16, 13.8],
        [14, 15],
        [12, 13.8],
        [10, 15],
        [8, 13.8],
        [6, 15],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9 9.75L15 9.75'),
    path('M12 13.8L12 18.5'),
    path('M6 21C6 19.3 8.7 18.5 12 18.5S18 19.3 18 21Z'),
  ],
  'desk-organizer': (p) => [
    rect(3, 11.5, 18, 9.5, R(2, p, 4.75)),
    path('M10 11.5L10 21'),
    pline(
      [
        [4.5, 11.5],
        [4.5, 5.5],
        [6.5, 3],
        [8.5, 5.5],
        [8.5, 11.5],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [12, 11.5],
        [12, 6],
        [19, 6],
        [19, 11.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M13.5 16L17.5 16'),
  ],
  'pencil-cup': (p) => [
    poly(
      [
        [5, 11],
        [19, 11],
        [18, 21],
        [6, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [6.54, 11.12],
        [5.5, 5],
        [6.8, 2.8],
        [8.5, 4.8],
        [9.5, 11],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    rect(11, 5, 3, 6, R(0.5, p, 1.5)),
    path('M17 11L19.5 3.5'),
  ],
  'blotter-pad': (p) => [
    rect(2.5, 5, 19, 14, R(1.5, p, 7)),
    path('M2.5 9L6.5 5'),
    path('M17.5 5L21.5 9'),
    path('M2.5 15L6.5 19'),
    path('M17.5 19L21.5 15'),
    path('M9 12L15 12'),
  ],
  'paper-weight': (p) => [
    poly(
      [
        [6, 15],
        [22, 15],
        [18, 20.5],
        [2, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6 17C5.5 8.5 8 3.5 12 3.5S18.5 8.5 18 17C15 18.3 9 18.3 6 17Z'),
    path('M12 15C10 14 9.2 11.2 10.8 10.2S14.5 10.4 13.8 12.2S11.2 13 12 11.8'),
  ],
  'globe-pencil-sharpener': (p) => [
    round(10, 10, 7, p),
    path('M3 10h14'),
    path('M10 3C5.5 6.5 5.5 13.5 10 17C14.5 13.5 14.5 6.5 10 3Z'),
    path('M10 17L10 21'),
    path('M6 21L14 21'),
    poly(
      [
        [15.5, 6.5],
        [19, 3],
        [21, 5],
        [17.5, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'double-sided-tape': P(4, ['swing'], swing([0, 1], [10.5, 12], 12)),
  'binding-machine': P(5, ['press'], press(2, [18, 12.5], 1)),
  'comb-binding': P(2, ['stagger'], ...stagger([0, 1], { x: 1, y: 0 })),
  'money-counter': P(6, ['lift'], lift([1, 2, 3, 4], [12, 3], 1.5)),
  'receipt-spike': P(5, ['press'], press([1, 2], [12, 6], 1)),
  'desk-organizer': P(5, ['lift'], lift(2, [6.5, 3.3], 1.5)),
  'pencil-cup': P(4, ['rattle'], rattle([1, 2, 3], [12.51, 11.12], 1)),
  'blotter-pad': P(6, ['pop'], pop(ALL, [12, 12], 0.06)),
  'paper-weight': P(3, ['press'], press([1, 2], [12, 17.97], 1)),
  'globe-pencil-sharpener': P(6, ['swing'], swing([0, 1, 2], [10, 10], 10)),
}
