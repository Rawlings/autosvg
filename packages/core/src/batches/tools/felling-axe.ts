// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'felling-axe': 'tools',
  'splitting-wedge': 'tools',
  'log-tongs': 'tools',
  'crosscut-saw': 'tools',
  'pole-saw': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'felling-axe': () => [
    path('M3.5 19.5C7 18 9 13.5 13.5 9'),
    path('M12 7.5L15 4.5L16.5 6C18 7.2 19.3 7.7 20.7 8.2C20.5 11 18.5 13 15.7 13.2C15.2 11.8 14.7 10.2 13.5 9Z'),
  ],
  'splitting-wedge': (p) => [
    path('M2.5 13.5C2.5 11 6.8 9 12 9S21.5 11 21.5 13.5S17.2 18 12 18S2.5 16 2.5 13.5Z'),
    path('M2.5 13.5L2.5 17.5C2.5 20 6.8 22 12 22S21.5 20 21.5 17.5L21.5 13.5'),
    poly(
      [
        [8, 2.5],
        [16, 2.5],
        [12, 13.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12 13.5L10.5 18L12.5 19.5L11.5 22'),
    path('M6 13.5C6 12.7 7 12 8.5 11.5M18 13.5C18 14.3 17 15 15.5 15.5'),
  ],
  'log-tongs': (p) => [
    round(12, 3.5, 2, p),
    path('M8 8.5L12 5.5L16 8.5'),
    path('M16 8.5C13 10.5 5 11 4.5 15.5C4.3 17.5 5.7 18.5 7.5 18'),
    path('M8 8.5C11 10.5 19 11 19.5 15.5C19.7 17.5 18.3 18.5 16.5 18'),
    round(12, 17.5, 4.5, p),
    dot(12, 17.5),
  ],
  'crosscut-saw': (p) => [
    path('M3 13L21 13L21 15.5L19 19L17.5 17L15.5 20.5L13.5 18.5L12 21L10.5 18.5L8.5 20.5L6.5 17L5 19L3 15.5Z'),
    rect(3, 3, 3, 10, R(1.5, p, 1.5)),
    rect(18, 3, 3, 10, R(1.5, p, 1.5)),
  ],
  'pole-saw': (p) => [
    path('M7.12 17.38L14 10.5'),
    poly(
      [
        [6.06, 16.32],
        [8.18, 18.44],
        [3.94, 22.68],
        [1.82, 20.56],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M13 9.5C13 5 16.5 2.5 21.5 2.5L21 6.5L18.5 6L19 9.5L16.5 9L17 12.5L15 11.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'felling-axe': P(2, ['swing'], swing(ALL, [3.5, 19.5], 8)),
  'splitting-wedge': P(5, ['press'], press(2, [12, 11.58], 1.2)),
  'log-tongs': P(6, ['press'], press(ALL, [12, 1.5], 0.8)),
  'crosscut-saw': P(3, ['swing'], lift(ALL, [12, 12], 1.2)),
  'pole-saw': P(3, ['swing'], swing(ALL, [2.44, 22.06], 6)),
}
