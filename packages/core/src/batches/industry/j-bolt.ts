// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'j-bolt': 'industry',
  'carriage-bolt': 'industry',
  'anchor-bolt': 'industry',
  'wall-plug': 'industry',
  'toggle-anchor': 'industry',
  rivet: 'industry',
  'cotter-pin': 'industry',
  circlip: 'industry',
  'dowel-pin': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'j-bolt': () => [
    path('M5.5 2.5L9 2.5L9 15C9 19 15 19 15 15L15 11.5L18.5 11.5L18.5 15C18.5 23.5 5.5 23.5 5.5 15Z'),
    path('M5.5 5.5L9 5.5'),
    path('M5.5 9L9 9'),
  ],
  'carriage-bolt': (p) => [
    path('M5 8C5 4.5 8.5 2.5 12 2.5S19 4.5 19 8Z'),
    rect(9.5, 8, 5, 3.5, R(0.5, p, 1.75)),
    path('M10 11.5L10 21.5L14 21.5L14 11.5'),
    path('M10 15L14 14'),
    path('M10 18.5L14 17.5'),
  ],
  'anchor-bolt': (p) => [
    pline(
      [
        [10.5, 5],
        [10.5, 2.5],
        [13.5, 2.5],
        [13.5, 5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    rect(7.5, 5, 9, 3.5, R(1, p, 1.75)),
    path('M5 8.5L19 8.5'),
    path('M10.5 8.5L10.5 14'),
    path('M13.5 8.5L13.5 14'),
    poly(
      [
        [8.5, 14],
        [15.5, 14],
        [14, 21.5],
        [10, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'wall-plug': () => [
    path(
      'M7 2.5L17 2.5L17 5L15 5L16.5 9L14.5 9.5L16 13.5L14 14L14.5 17L13.5 21.5L10.5 21.5L9.5 17L10 14L8 13.5L9.5 9.5L7.5 9L9 5L7 5Z',
    ),
    path('M12 9L12 21.5'),
  ],
  'toggle-anchor': (p) => [
    rect(10, 3, 4, 4, R(1, p, 2)),
    poly(
      [
        [10, 3.5],
        [2.5, 9.5],
        [4.5, 12],
        [10, 7],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [14, 3.5],
        [21.5, 9.5],
        [19.5, 12],
        [14, 7],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 7L12 17.5'),
    rect(8, 17.5, 8, 3.5, R(1, p, 1.75)),
  ],
  rivet: (p) => [
    path('M6 8C6 5 8.5 3.5 12 3.5S18 5 18 8Z'),
    rect(9.5, 8, 5, 9, R(0.5, p, 2.5)),
    path('M5 12L9.5 12'),
    path('M14.5 12L19 12'),
    path('M12 17L12 21.5'),
  ],
  'cotter-pin': () => [path('M10.5 8.5C6 7 6 2.5 12 2.5S18 7 13.5 8.5L13.5 21.5'), path('M10.5 8.5L10.5 19.5')],
  circlip: (p) => [
    path('M9 20.5C5 19 3 16 3 12.5A9 9 0 0 1 21 12.5C21 16 19 19 15 20.5'),
    round(9.5, 19, 1.5, p),
    round(14.5, 19, 1.5, p),
  ],
  'dowel-pin': () => [
    path('M9.5 2.5L14.5 2.5L16 5L16 19L14.5 21.5L9.5 21.5L8 19L8 5Z'),
    path('M10.8 6L10.8 18'),
    path('M13.2 6L13.2 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'j-bolt': P(3, ['rattle'], rattle(ALL, [12, 11.94], 0.8)),
  'carriage-bolt': P(5, ['rattle'], press(ALL, [12, 12], 1)),
  'anchor-bolt': P(6, ['press'], press(ALL, [12, 12], 1)),
  'wall-plug': P(2, ['press'], press(ALL, [12, 12], 1)),
  'toggle-anchor': P(5, ['flap'], swing(1, [10, 5], -10), swing(2, [14, 5], 10)),
  rivet: P(5, ['press'], press(ALL, [12, 12.5], 1)),
  'cotter-pin': P(2, ['wiggle'], swing(ALL, [12, 2.5], 8)),
  circlip: P(3, ['squeeze'], swing(0, [12, 12], 5)),
  'dowel-pin': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
