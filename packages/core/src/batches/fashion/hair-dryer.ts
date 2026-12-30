// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hair-dryer': 'fashion',
  hairbrush: 'fashion',
  'hair-clipper': 'fashion',
  'straight-razor': 'fashion',
  'safety-razor': 'fashion',
  'shaving-brush': 'fashion',
  'flat-iron': 'fashion',
  comb: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'hair-dryer': (p) => [
    path(
      'M9.5 4.5L15.5 4.5C18 4.5 20 6.5 20 9S18 13.5 15.5 13.5L9.5 13.5C7.5 13.5 6 12.5 4 12L4 6C6 5.5 7.5 4.5 9.5 4.5Z',
    ),
    round(15.5, 9, 2, p),
    path('M12 13.5L13 20L17 20L16.54 13.38'),
  ],
  hairbrush: (p) => [
    poly(
      [
        [14.47, 1.75],
        [22.25, 9.53],
        [13.77, 18.01],
        [5.99, 10.23],
      ],
      [5, 5, 5, 5],
      p,
    ),
    path('M8.99 13.24L5.11 17.13C3.9 18.33 5.67 20.1 6.87 18.89L10.76 15.01'),
    path(
      'M14.12 6.34L14.13 6.35ZM15.89 8.11L15.9 8.12ZM17.66 9.88L17.66 9.89ZM12.35 8.11L12.36 8.12ZM14.12 9.88L14.13 9.89ZM15.89 11.65L15.9 11.65ZM10.59 9.88L10.59 9.89ZM12.35 11.65L12.36 11.65ZM14.12 13.41L14.13 13.42Z',
    ),
  ],
  'hair-clipper': (p) => [
    rect(5.5, 5.5, 13, 3.5, R(1, p, 1.75)),
    path('M7 5.5L7 2.8M9.5 5.5L9.5 2.8M12 5.5L12 2.8M14.5 5.5L14.5 2.8M17 5.5L17 2.8'),
    path('M7 9L8.2 17C8.4 18.3 9.2 19 10.4 19L13.6 19C14.8 19 15.6 18.3 15.8 17L17 9'),
    path('M12 12L12 15'),
    path('M12 19C12 21.5 14 21.5 16 21.5'),
  ],
  'straight-razor': (p) => [
    poly(
      [
        [4, 3],
        [15, 7],
        [13.5, 11.2],
        [2.5, 7.2],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
    pline(
      [
        [14.3, 9],
        [18.5, 12],
        [21, 10.5],
      ],
      [0, 1, 0],
      p,
    ),
    path(
      'M17.5 11C19 10.7 20 12.5 18.7 13.8C15 17.4 9.7 20.1 5 20.8C2.8 21.1 2.2 18.3 4.3 17.8C9 16.8 12.8 15 15.5 12.2C16 11.6 16.7 11.2 17.5 11Z',
    ),
    dot(18, 12),
  ],
  'safety-razor': (p) => [
    rect(5, 3.5, 14, 5, R(2, p, 2.5)),
    path('M7 6L17 6'),
    path('M12 8.5L12 11'),
    rect(10.5, 11, 3, 10, R(1.5, p, 1.5)),
  ],
  'shaving-brush': (p) => [
    path('M8.5 13C8 9.5 5.5 8 5.5 5C9 2.3 15 2.3 18.5 5C18.5 8 16 9.5 15.5 13'),
    path('M10.5 13L9.5 7.5'),
    path('M13.5 13L14.5 7.5'),
    rect(7.5, 13, 9, 2.5, R(1, p, 1.25)),
    path(
      'M9.5 15.5C10.5 17.3 8 18 8 20C8 20.8 8.7 21.5 9.5 21.5L14.5 21.5C15.3 21.5 16 20.8 16 20C16 18 13.5 17.3 14.5 15.5',
    ),
  ],
  'flat-iron': (p) => [
    poly(
      [
        [2.24, 5.86],
        [16.44, 4.97],
        [17.56, 7.75],
        [3.55, 9.1],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [7.86, 19.76],
        [18.69, 10.53],
        [17.56, 7.75],
        [6.54, 16.52],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.49 5.51L8.75 8.62'),
    path('M11.87 16.36L10.62 13.25'),
    path('M17.37 8.47C18.95 7.19 20.26 7.74 20.82 9.13C21.19 10.06 21.21 10.92 20.83 11.83'),
  ],
  comb: (p) => [
    pline(
      [
        [3, 11],
        [3, 6.5],
        [21, 6.5],
        [21, 11],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M3 11L21 11'),
    path('M4.5 11L4.5 17.5'),
    path('M8.25 11L8.25 17.5'),
    path('M12 11L12 17.5'),
    path('M15.75 11L15.75 17.5'),
    path('M19.5 11L19.5 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hair-dryer': P(3, ['rattle'], rattle(ALL, [12, 12.25], 1)),
  hairbrush: P(3, ['swing'], swing(ALL, [12.44, 19.3], 8)),
  'hair-clipper': P(5, ['rattle'], rattle(ALL, [12, 12.15], 0.8)),
  'straight-razor': P(4, ['swing'], swing([0, 1], [18, 12], 8)),
  'safety-razor': P(4, ['press'], press(ALL, [12, 12.25], 1)),
  'shaving-brush': P(5, ['swing'], swing([0, 1, 2, 3, 4], [12, 21.5], 10)),
  'flat-iron': P(5, ['press'], press([0, 2], [9.94, 7.02], 0.8), press([1, 3], [12.62, 13.68], -0.8)),
  comb: P(7, ['lift'], lift(ALL, [12, 12], 1)),
}
