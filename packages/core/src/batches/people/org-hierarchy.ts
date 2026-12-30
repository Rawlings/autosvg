// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'org-hierarchy': 'people',
  'employee-badge': 'people',
  'raised-hand': 'people',
  'applause-hands': 'people',
  'high-five': 'people',
  'fist-bump': 'people',
  'waving-hand': 'people',
  'pointing-hand': 'people',
  'meditation-figure': 'people',
  'walking-figure': 'people',
}

export const recipes: Record<string, Recipe> = {
  'org-hierarchy': (p) => [
    rect(8.5, 2.5, 7, 6, R(1.5, p, 3)),
    rect(2.5, 15.5, 7, 6, R(1.5, p, 3)),
    rect(14.5, 15.5, 7, 6, R(1.5, p, 3)),
    pline(
      [
        [6, 15.5],
        [6, 12],
        [18, 12],
        [18, 15.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 8.5L12 12'),
  ],
  'employee-badge': (p) => [
    rect(4, 5.5, 16, 16, R(2.5, p, 8)),
    rect(9.5, 2.5, 5, 6, R(1, p, 2.5)),
    round(12, 13, 2, p),
    path('M8 18.5L16 18.5'),
  ],
  'raised-hand': () => [
    path(
      'M7.5 14.5L7.5 6C7.5 4 10.5 4 10.5 6L10.5 11L10.5 4.5C10.5 2 13.7 2 13.7 4.5L13.7 11L13.7 5.5C13.7 3.5 16.7 3.5 16.7 5.5L16.7 11.5L16.7 8C16.7 6 19.7 6 19.7 8L19.7 15C19.7 19 17.2 21.5 13.2 21.5C10.2 21.5 8.7 20.5 7.2 18.5L4.5 15C3.5 13.5 5.5 12 7 13.2L7.5 14.5Z',
    ),
  ],
  'applause-hands': () => [
    path(
      'M11.5 21.5L8 18C6.5 16.5 6.5 15 8 13.5L12 9.5C13.5 8 15.2 9.5 13.8 11.1C15.5 9.6 17.3 11.3 15.8 13.1C17.5 11.7 19.3 13.5 17.8 15.3L14.3 19.8C13.5 21 12.3 21.8 11.5 21.5Z',
    ),
    path('M5 15.5L3.5 14C2 12.5 2 11 3.5 9.5L7.5 5.5C9 4 10.7 5.5 9.3 7.1C11 5.6 12.8 7.3 11.9 9.6'),
    path('M15 3L15 5'),
    path('M20 5L18.5 6.5'),
    path('M19.5 10L21.5 10'),
  ],
  'high-five': () => [
    path('M7 21.5L7 18L3.5 14C2.5 12.5 4.3 11.3 5.5 12.5L7 14L7 8C7 6 11 6 11 8L11 21.5'),
    path('M17 21.5L17 18L20.5 14C21.5 12.5 19.7 11.3 18.5 12.5L17 14L17 8C17 6 13 6 13 8L13 21.5'),
    path('M12 2.5L12 4'),
    path('M7 3L8.5 4.5'),
    path('M17 3L15.5 4.5'),
  ],
  'fist-bump': () => [
    path(
      'M2.5 12L5.5 12C6.5 11 7.5 10.5 9 10.5C11.5 10.5 11.5 13.5 9 13.5C11.5 13.5 11.5 16.5 9 16.5C11.5 16.5 11.5 19.5 9 19.5C7.5 19.5 6.5 19 5.5 18L2.5 18',
    ),
    path(
      'M21.5 12L18.5 12C17.5 11 16.5 10.5 15 10.5C12.5 10.5 12.5 13.5 15 13.5C12.5 13.5 12.5 16.5 15 16.5C12.5 16.5 12.5 19.5 15 19.5C16.5 19.5 17.5 19 18.5 18L21.5 18',
    ),
    path('M12 5L12 7.5'),
    path('M7.5 6L9 8'),
    path('M16.5 6L15 8'),
  ],
  'waving-hand': () => [
    path(
      'M8.39 12.8L10.21 6.04C10.72 4.11 13.43 4.83 12.91 6.76L11.88 10.63L13.43 4.83C14 2.71 16.9 3.48 16.33 5.61L14.77 11.4L16.07 6.57C16.59 4.64 19.29 5.37 18.77 7.3L17.22 13.1L18 10.2C18.51 8.27 21.22 8.99 20.7 10.92L19.15 16.72C18.11 20.58 15.18 21.87 11.8 20.96C9.19 20.26 8 18.91 7.17 16.61L5.29 12.8C4.91 11.14 6.98 10.35 7.83 11.82L8.39 12.8Z',
    ),
    path('M2.8 8C3 5.5 4.5 3.5 6.8 3'),
    path('M2.8 18C3 19.2 3.8 20.5 5 21.2'),
  ],
  'pointing-hand': () => [
    path(
      'M7.5 15.5L7.5 4.5C7.5 2 10.7 2 10.7 4.5L10.7 11C10.7 9 13.7 9 13.7 11L13.7 12C13.7 10 16.7 10 16.7 12L16.7 13C16.7 11 19.7 11 19.7 13L19.7 15C19.7 19 17.2 21.5 13.5 21.5C10.7 21.5 9.2 20.7 7.7 18.7L4.5 15C3.5 13.3 5.5 12 6.8 13.3L7.5 14',
    ),
  ],
  'meditation-figure': (p) => [
    round(12, 5, 2.5, p),
    path('M9 17.18L9 12C9 8.5 15 8.5 15 12L15 17.18'),
    pline(
      [
        [9.16, 11.06],
        [6.5, 13],
        [5.31, 17.48],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14.84, 11.06],
        [17.5, 13],
        [18.69, 17.48],
      ],
      [0, 1, 0],
      p,
    ),
    path('M4 19C5.5 16 9 16.5 12 19C15 16.5 18.5 16 20 19C20.5 20.5 19.5 21.5 18 21.5L6 21.5C4.5 21.5 3.5 20.5 4 19Z'),
  ],
  'walking-figure': (p) => [
    round(12.5, 4.5, 2, p),
    path('M11.5 8L10 14'),
    pline(
      [
        [10, 14],
        [13.5, 17],
        [14.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M10 14L7.5 21.5'),
    pline(
      [
        [11.5, 8],
        [8, 10.5],
        [7.5, 13.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [11.5, 8],
        [14, 11.5],
        [17, 12.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'org-hierarchy': P(5, ['grow'], pop([1, 2], [12, 15.5], 0.12)),
  'employee-badge': P(4, ['dangle'], swing(ALL, [12, 2.5], 6)),
  'raised-hand': P(1, ['raise'], lift(ALL, [11.97, 21.5], 1)),
  'applause-hands': P(5, ['clap'], lift(0, [12.62, 15.22], 1), lift(1, [7.26, 10.19], -0.8)),
  'high-five': P(5, ['slap'], lift(0, [7.1, 14], 0.9), lift(1, [16.9, 14], -0.9)),
  'fist-bump': P(5, ['bump'], lift(0, [6.69, 15], 0.9), lift(1, [17.31, 15], -0.9)),
  'waving-hand': P(3, ['wave'], swing(0, [13, 20], 12)),
  'pointing-hand': P(1, ['tap'], press(ALL, [11.96, 2.63], 0.9)),
  'meditation-figure': P(5, ['breathe'], pop([0, 1], [12, 17.18], 0.08)),
  'walking-figure': P(6, ['walk'], lift(ALL, [12.25, 21.5], 0.8)),
}
