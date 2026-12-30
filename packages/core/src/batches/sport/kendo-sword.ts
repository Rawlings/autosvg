// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'kendo-sword': 'sport',
  'kendo-mask': 'sport',
  'fencing-mask': 'sport',
  'fencing-glove': 'sport',
  'sumo-wrestler': 'sport',
  'wrestling-singlet': 'sport',
  'wrestling-mat': 'sport',
  'octagon-cage': 'sport',
  'archery-target': 'sport',
  crossbow: 'sport',
}

export const recipes: Record<string, Recipe> = {
  'kendo-sword': () => [
    path('M9.5 12.8L18.2 4.1'),
    path('M11.2 14.5L19.9 5.8'),
    path('M18.2 4.1C19.7 2.6 21.4 4.3 19.9 5.8'),
    path('M8 11.3L12.7 16'),
    path('M10.3 13.7L3.5 20.5'),
    path('M14.8 7.5L16.5 9.2'),
  ],
  'kendo-mask': (p) => [
    path('M8 3L16 3C18 3 18.7 7.2 19.5 11L21.5 20.5L16.5 19L15 21.5L9 21.5L7.5 19L2.5 20.5L4.5 11C5.3 7.2 6 3 8 3Z'),
    rect(8, 6, 8, 11.5, R(3, p, 4)),
    path('M8 9.5L16 9.5'),
    path('M8 13L16 13'),
    path('M12 6L12 17.5'),
  ],
  'fencing-mask': (p) => [
    path('M5.5 9C5.5 5 8.5 2.5 12 2.5S18.5 5 18.5 9L18.5 12C18.5 15.5 15.5 18 12 18S5.5 15.5 5.5 12Z'),
    path('M9.5 3C8.5 7 8.5 13 10 17.7'),
    path('M14.5 3C15.5 7 15.5 13 14 17.7'),
    path('M5.5 10.5L18.5 10.5'),
    pline(
      [
        [5.87, 14.05],
        [4, 17.5],
        [12, 21.5],
        [20, 17.5],
        [18.13, 14.05],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'fencing-glove': (p) => [
    path(
      'M7.13 14.19L4.2 10.8C3.4 9.8 4.9 8.4 5.9 9.4L7.5 11L7.5 4.5C7.5 2.8 10 2.8 10 4.5L10 9.5L10 3.7C10 2 12.5 2 12.5 3.7L12.5 9.5L12.5 4.5C12.5 2.8 15 2.8 15 4.5L15 10L15 6.5C15 4.8 17.5 4.8 17.5 6.5L17.5 14.19',
    ),
    poly(
      [
        [7, 14],
        [17.5, 14],
        [20, 21.5],
        [4.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.87 17.5L18.7 17.5'),
  ],
  'sumo-wrestler': (p) => [
    round(12, 7, 2.5, p),
    dot(12, 3),
    pline(
      [
        [8.5, 9.8],
        [4, 11],
        [2.5, 16],
        [5, 16.5],
        [6.5, 13.5],
        [6.5, 17.5],
        [4.5, 21.5],
        [9, 21.5],
        [10.5, 18.5],
        [13.5, 18.5],
        [15, 21.5],
        [19.5, 21.5],
        [17.5, 17.5],
        [17.5, 13.5],
        [19, 16.5],
        [21.5, 16],
        [20, 11],
        [15.5, 9.8],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M6.5 15.5L17.5 15.5'),
    path('M12 15.5L12 18.5'),
  ],
  'wrestling-singlet': () => [
    path(
      'M6.5 3L9 3L9 5C9 9 15 9 15 5L15 3L17.5 3L17.5 8C17.5 10 19 10.5 19 12.5L19 21L13.5 21L12 16.5L10.5 21L5 21L5 12.5C5 10.5 6.5 10 6.5 8Z',
    ),
    path('M5 12.5L19 12.5'),
  ],
  'wrestling-mat': (p) => [
    poly(
      [
        [6, 5.5],
        [18, 5.5],
        [22, 18.5],
        [2, 18.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 8.5C15.5 8.5 18 10 18 12S15.5 16 12 16S6 14 6 12S8.5 8.5 12 8.5Z'),
    path('M10.5 12L13.5 12'),
  ],
  'octagon-cage': (p) => [
    poly(
      [
        [8, 4.5],
        [16, 4.5],
        [21.5, 7.5],
        [21.5, 9.5],
        [16, 12.5],
        [8, 12.5],
        [2.5, 9.5],
        [2.5, 7.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [2.5, 9.5],
        [2.5, 16.5],
        [8, 19.5],
        [16, 19.5],
        [21.5, 16.5],
        [21.5, 9.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M8 12.5L8 19.5'),
    path('M16 12.5L16 19.5'),
    path('M8 12.5L16 19.5'),
    path('M16 12.5L8 19.5'),
  ],
  'archery-target': (p) => [
    round(12, 10, 7.5, p),
    round(12, 10, 3.5, p),
    dot(12, 10),
    path('M8 16.4L5 21.5'),
    path('M16 16.4L19 21.5'),
  ],
  crossbow: (p) => [
    path('M2.5 10C5.5 4.5 18.5 4.5 21.5 10'),
    path('M2.5 10L12 13.5L21.5 10'),
    rect(10.5, 9, 3, 12.5, R(1, p, 1.5)),
    path('M12 9L12 2.5'),
    path('M10 4.5L12 2.5L14 4.5'),
    path('M13.5 16L16 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'kendo-sword': P(6, ['swing'], swing(ALL, [3.5, 20.5], 6)),
  'kendo-mask': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'fencing-mask': P(5, ['rattle'], rattle(ALL, [12, 21.44], 0.8)),
  'fencing-glove': P(3, ['lift'], lift(ALL, [11.79, 21.5], 1)),
  'sumo-wrestler': P(5, ['press'], press(ALL, [12, 21.5], 0.8)),
  'wrestling-singlet': P(2, ['swing'], swing(ALL, [12, 3], 5)),
  'wrestling-mat': P(3, ['press'], press(ALL, [12, 18.5], 0.8)),
  'octagon-cage': P(6, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
  'archery-target': P(5, ['pop'], pop([1, 2], [12, 10], 0.15)),
  crossbow: P(6, ['press'], press([3, 4], [12, 10], 1.2)),
}
