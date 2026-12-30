// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rail-crane': 'transport',
  handcar: 'transport',
  'rack-railway': 'transport',
  'cow-catcher': 'transport',
  'train-wheel': 'transport',
  bogie: 'transport',
  'buffer-stop': 'transport',
  'rail-track': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'rail-crane': (p) => [
    rect(2.5, 14, 19, 3, R(0.5, p, 1.5)),
    rect(3.5, 9, 7, 5, R(1, p, 2.5)),
    path('M8 9L19.5 3.5'),
    path('M19.5 3.5V8.5C19.5 11.5 16 11.5 16 9.5'),
    round(6.5, 19, 2, p),
    round(17.5, 19, 2, p),
  ],
  handcar: (p) => [
    rect(3, 13.5, 18, 3, R(0.5, p, 1.5)),
    pline(
      [
        [9, 13.5],
        [12, 7],
        [15, 13.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M4.59 4.54L19.41 9.46'),
    path('M3.5 7L5.5 2.5'),
    path('M18.5 11.5L20.5 7'),
    round(7, 19, 2.5, p),
    round(17, 19, 2.5, p),
  ],
  'rack-railway': (p) => [
    poly(
      [
        [3, 7.5],
        [16.5, 3.5],
        [18.8, 11],
        [5.2, 15],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(8, 15.5, 2, p),
    round(16.5, 13, 2, p),
    path('M2.5 18.8L21.5 13.2'),
    path('M5 18.1L5.6 20'),
    path('M10 16.6L10.6 18.5'),
    path('M15 15.1L15.6 17'),
    path('M20 13.7L20.6 15.6'),
  ],
  'cow-catcher': (p) => [
    path('M9 15V7H21.5V15Z'),
    poly(
      [
        [12, 7],
        [11, 3],
        [16, 3],
        [15, 7],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9, 10],
        [9, 20],
        [2.5, 20],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6 14.6L6 20'),
    round(13.5, 17.5, 2.5, p),
    round(19, 17.5, 2.5, p),
  ],
  'train-wheel': (p) => [
    round(11, 11, 8.5, p),
    round(11, 11, 2, p),
    rect(9.5, 13.5, 12, 3, R(1.5, p, 1.5)),
    path('M2.5 21.5L21.5 21.5'),
  ],
  bogie: (p) => [
    rect(2.5, 8, 19, 4, R(1, p, 2)),
    rect(9.5, 4.5, 5, 3.5, R(0.5, p, 1.75)),
    round(7, 16, 4, p),
    round(17, 16, 4, p),
    dot(7, 16),
    dot(17, 16),
  ],
  'buffer-stop': (p) => [
    rect(3, 3.5, 18, 5.5, R(1, p, 2.75)),
    path('M7 9L10 3.5'),
    path('M13 9L16 3.5'),
    path('M8 9L8 13.5'),
    path('M16 9L16 13.5'),
    path('M8 13.5L5 21.5'),
    path('M16 13.5L19 21.5'),
    path('M4 17.5L20 17.5'),
  ],
  'rail-track': () => [
    path('M8 2.5L5 21.5'),
    path('M16 2.5L19 21.5'),
    path('M5.5 6L18.5 6'),
    path('M4 11.5L20 11.5'),
    path('M3 17L21 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rail-crane': P(6, ['swing'], swing([2, 3], [8, 9], 6)),
  handcar: P(7, ['swing'], swing([2, 3, 4], [12, 7], 12)),
  'rack-railway': P(8, ['lift'], ...stagger([0, 1, 2], { x: 0.9, y: -0.3 })),
  'cow-catcher': P(6, ['press'], press(ALL, [2.92, 11.5], 0.9)),
  'train-wheel': P(4, ['swing'], swing([0, 1], [11, 11], 30)),
  bogie: P(6, ['lift'], lift([0, 1], [12, 12], 1)),
  'buffer-stop': P(8, ['rattle'], rattle([0, 1, 2], [12, 6.25], 0.8)),
  'rail-track': P(5, ['rattle'], ...stagger([2, 3, 4], { x: 0, y: 1.5 })),
}
