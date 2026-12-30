// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sausage-stuffer': 'tools',
  'boning-knife': 'tools',
  'honing-steel': 'tools',
  'meat-tenderizer': 'tools',
  'butcher-twine': 'tools',
  'butcher-paper-roll': 'tools',
  'meat-thermometer': 'tools',
  'chainmail-glove': 'tools',
  'carving-fork': 'tools',
  'jerky-rack': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'sausage-stuffer': (p) => [
    rect(3.5, 7.5, 10, 8, R(2, p, 4)),
    pline(
      [
        [8.5, 7.5],
        [8.5, 3.5],
        [13, 3.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [13.5, 9],
        [19, 10],
        [19, 12.5],
        [13.5, 13.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M18.88 10.1C22 10 21.5 13 21 15.5C20.5 18.5 19 21.5 16.5 21S15.5 18 16.5 16.5S17 13.5 17.55 12.76'),
    path('M6 15.5L5 20.5'),
    path('M11 15.5L12 20.5'),
  ],
  'boning-knife': (p) => [
    path('M10.5 12.5C13.5 8.5 16.5 3.5 20.5 2.5C20.5 8 17 13.5 13 15Z'),
    poly(
      [
        [2.2, 19.97],
        [9.97, 12.2],
        [12.8, 15.03],
        [5.03, 22.8],
      ],
      [2, 2, 2, 2],
      p,
    ),
  ],
  'honing-steel': (p) => [
    poly(
      [
        [2.26, 19.41],
        [7.91, 13.76],
        [10.74, 16.59],
        [5.09, 22.24],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7.5 13.5L9.91 16.52'),
    poly(
      [
        [9.31, 13.17],
        [19.92, 2.56],
        [21.69, 4.33],
        [11.08, 14.94],
      ],
      [1.25, 1.25, 1.25, 1.25],
      p,
    ),
  ],
  'meat-tenderizer': (p) => [
    poly(
      [
        [5, 3.5],
        [19, 3.5],
        [20.5, 5],
        [19, 6.5],
        [20.5, 8],
        [19, 9.5],
        [20.5, 11],
        [19, 12],
        [5, 12],
        [3.5, 11],
        [5, 9.5],
        [3.5, 8],
        [5, 6.5],
        [3.5, 5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(10.5, 12, 3, 9.5, R(1.5, p, 1.5)),
  ],
  'butcher-twine': (p) => [
    rect(4, 3.5, 12, 3, R(1, p, 1.5)),
    rect(4, 17.5, 12, 3, R(1, p, 1.5)),
    path('M5.5 6.5L5.5 17.5'),
    path('M14.5 6.5L14.5 17.5'),
    path('M5.5 9L14.5 12M5.5 12.5L14.5 15.5'),
    path('M14.5 14C19.5 13 20.5 16 20.5 20'),
  ],
  'butcher-paper-roll': (p) => [
    rect(3, 3.5, 18, 9, R(4, p, 4.5)),
    round(7, 8, 1.5, p),
    path('M9 12.5L9 18L11 17L13 18L15 17L17 18L17 12.5'),
    path('M5 12L5 20.5'),
    path('M19 12L19 20.5'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  'meat-thermometer': (p) => [
    round(12, 9, 6.5, p),
    path('M12 9L15 6'),
    poly(
      [
        [10, 15.5],
        [14, 15.5],
        [14, 17.5],
        [10, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 17.5L12 21.5'),
  ],
  'chainmail-glove': (p) => [
    path(
      'M8.5 17.5L8.5 11.5L6 9C4.5 7.5 6.5 5.5 8 7L9.5 8.5L9.5 5.5C9.5 3.5 12.5 3.5 12.5 5.5L12.5 4.5C12.5 2.5 15.5 2.5 15.5 4.5L15.5 5.5C15.5 3.5 18.5 3.5 18.5 5.5L18.5 17.5Z',
    ),
    rect(8.5, 17.5, 10, 4, R(1, p, 2)),
    path('M8.5 11.5L14.5 17.5L18.5 13.5L15.5 10.5M18.5 11.5L12.5 17.5L8.5 13.5L11.5 10.5'),
  ],
  'carving-fork': (p) => [
    path('M8.5 2.5C7.5 6 8 10.5 12 12C16 10.5 16.5 6 15.5 2.5'),
    path('M12 12L12 14'),
    rect(10, 14, 4, 7.5, R(2, p, 2)),
  ],
  'jerky-rack': () => [
    path('M2.5 4.5L21.5 4.5'),
    path('M4 4.5L4 20.5M20 4.5L20 20.5'),
    path('M7.5 4.5C6 7.5 9 9.5 7.5 12.5S8.5 16 7.5 17.5L9.5 17.5C10.5 16 8.5 15 10 12.5S8.5 7.5 10 4.5'),
    path('M13.5 4.5C12 7.5 15 9.5 13.5 12.5S14.5 16 13.5 17.5L15.5 17.5C16.5 16 14.5 15 16 12.5S14.5 7.5 16 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sausage-stuffer': P(6, ['swing'], swing(1, [8.5, 7.5], 12)),
  'boning-knife': P(2, ['press'], press(ALL, [3.03, 21.97], 0.9)),
  'honing-steel': P(3, ['swing'], swing(ALL, [3.09, 21.41], 6)),
  'meat-tenderizer': P(2, ['press'], press(ALL, [12, 21.5], 0.9)),
  'butcher-twine': P(6, ['rattle'], rattle(ALL, [12.25, 12], 0.9)),
  'butcher-paper-roll': P(6, ['lift'], lift(2, [13, 12.5], 1)),
  'meat-thermometer': P(4, ['swing'], swing(1, [12, 9], 35)),
  'chainmail-glove': P(3, ['swing'], swing(ALL, [11.98, 21.5], 8)),
  'carving-fork': P(3, ['press'], press(ALL, [12, 21.5], 0.9)),
  'jerky-rack': P(4, ['swing'], swing(2, [8.5, 4.5], 6), swing(3, [14.5, 4.5], 6)),
}
