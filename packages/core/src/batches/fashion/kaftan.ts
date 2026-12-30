// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  kaftan: 'fashion',
  thobe: 'fashion',
  tunic: 'fashion',
  'peplum-top': 'fashion',
  'off-shoulder-top': 'fashion',
  'tie-front-shirt': 'fashion',
  'denim-jacket': 'fashion',
  'leather-jacket': 'fashion',
  'bomber-jacket': 'fashion',
  windbreaker: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  kaftan: () => [
    path('M9.5 3H14.5L21.5 13.5L17.5 15L18.5 21H5.5L6.5 15L2.5 13.5z'),
    path('M9.5 3L12 10.5L14.5 3'),
    path('M12 10.5L12 17'),
  ],
  thobe: (p) => [
    poly(
      [
        [10, 4.5],
        [14, 4.5],
        [17.5, 6],
        [19.5, 15.5],
        [16.5, 16.5],
        [15.5, 10.5],
        [16.5, 21.5],
        [7.5, 21.5],
        [8.5, 10.5],
        [7.5, 16.5],
        [4.5, 15.5],
        [6.5, 6],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(10, 2.5, 4, 2, 0),
    path('M12 4.5L12 13'),
  ],
  tunic: () => [
    path('M9 3.5L4 6L5.5 11L8.5 9.5L5.5 20C9 21.5 15 21.5 18.5 20L15.5 9.5L18.5 11L20 6L15 3.5L12 8z'),
    path('M7.52 13L16.48 13'),
  ],
  'peplum-top': () => [
    path('M8.5 3C9 6.5 15 6.5 15.5 3L17.5 4L16 9L15.5 13H8.5L8 9L6.5 4z'),
    path('M8.5 13L4.5 19.5C6 18.5 7.5 21 9.5 20C11 19 13 21.5 14.5 20C16.5 19 18 21 19.5 19.5L15.5 13'),
    path('M10.5 13L9.5 17'),
    path('M13.5 13L14.5 17'),
  ],
  'off-shoulder-top': () => [
    path('M9.5 2.5C9.5 5.5 6.5 6 3.5 7'),
    path('M14.5 2.5C14.5 5.5 17.5 6 20.5 7'),
    path('M4 10H20L21.5 14.5C19.5 14.5 18.5 13.5 17 13H7C5.5 13.5 4.5 14.5 2.5 14.5z'),
    path('M7 13L8 21H16L17 13'),
  ],
  'tie-front-shirt': (p) => [
    path('M9 3.5L4 6L2.5 11L6 12L7 10V15.5H17V10L18 12L21.5 11L20 6L15 3.5L12 7z'),
    path('M12 7L12 15.5'),
    round(12, 16.5, 1.5, p),
    path('M11 17.5L8 21'),
    path('M13 17.5L16 21'),
  ],
  'denim-jacket': (p) => [
    poly(
      [
        [9, 3.5],
        [15, 3.5],
        [19, 5.5],
        [21.5, 17],
        [18, 18],
        [17, 11],
        [17, 20.5],
        [7, 20.5],
        [7, 11],
        [6, 18],
        [2.5, 17],
        [5, 5.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9 3.5L10 7.5L12 5.5L14 7.5L15 3.5'),
    path('M12 5.5L12 17'),
    path('M7 17L17 17'),
    path('M8 10.5L10 10.5'),
    path('M14 10.5L16 10.5'),
  ],
  'leather-jacket': (p) => [
    poly(
      [
        [9, 3.5],
        [15, 3.5],
        [19, 5.5],
        [21.5, 17],
        [18, 18],
        [17, 11],
        [17, 20.5],
        [7, 20.5],
        [7, 11],
        [6, 18],
        [2.5, 17],
        [5, 5.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9 3.5L8 9.5L13 13.5'),
    path('M15 3.5L16 9.5L13 13.5'),
    path('M13 13.5L10 20.5'),
    path('M13.5 17.5L15.5 16'),
  ],
  'bomber-jacket': () => [
    path('M9 3.5L6 5C4.5 6 3 13 3 18.5H7V20.5H17V18.5H21C21 13 19.5 6 18 5L15 3.5C14.5 8 9.5 8 9 3.5z'),
    path('M12 6.8L12 20.5'),
    path('M7 11L7 18.5'),
    path('M17 11L17 18.5'),
    path('M7 17.5L17 17.5'),
  ],
  windbreaker: (p) => [
    path('M8 8C7 4 9 2.5 12 2.5C15 2.5 17 4 16 8'),
    path('M8 8L5.5 9L2.5 18L6 19L7 14V21H17V14L18 19L21.5 18L18.5 9L16 8L12 10z'),
    path('M12 10L12 21'),
    pline(
      [
        [7, 14],
        [12, 16],
        [17, 14],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  kaftan: P(3, ['swing'], swing(ALL, [12, 3], 3)),
  thobe: P(3, ['swing'], swing(ALL, [12, 2.5], 3)),
  tunic: P(2, ['swing'], swing(ALL, [12, 3.5], 3)),
  'peplum-top': P(4, ['swing'], swing(ALL, [12, 3], 3)),
  'off-shoulder-top': P(4, ['swing'], swing(ALL, [12, 2.5], 3)),
  'tie-front-shirt': P(5, ['swing'], swing(ALL, [12, 3.5], 3)),
  'denim-jacket': P(6, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'leather-jacket': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'bomber-jacket': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  windbreaker: P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
